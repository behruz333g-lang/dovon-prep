create function public.handle_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 -- Never copy role, XP, or username from untrusted signup metadata.
 insert into public.profiles(id,full_name,avatar_url)
 values (new.id,left(coalesce(new.raw_user_meta_data->>'full_name',''),120),null);
 return new;
end $$;
revoke all on function public.handle_new_user() from public,anon,authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create function public.complete_onboarding(p_role text,p_username text,p_full_name text,p_country text default null,p_bio text default '',p_target_score integer default 1200)
returns public.profiles language plpgsql security definer set search_path='' as $$
declare p public.profiles;
begin
 if auth.uid() is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_role not in ('student','teacher') or p_role is null then raise exception 'Choose student or teacher' using errcode='22023'; end if;
 select * into p from public.profiles where id=auth.uid() for update;
 if not found or p.role is not null or p.onboarding_completed_at is not null then raise exception 'Onboarding already completed' using errcode='42501'; end if;
 update public.profiles set role=p_role,username=lower(trim(p_username)),full_name=trim(p_full_name),country=p_country,bio=p_bio,target_score=p_target_score,onboarding_completed_at=now() where id=auth.uid() returning * into p;
 if p_role='teacher' then
  insert into public.subscriptions(teacher_id,plan_name,max_students,status,expires_at) values(auth.uid(),'trial',10,'active',now()+interval '7 days');
 end if;
 return p;
end $$;
revoke all on function public.complete_onboarding(text,text,text,text,text,integer) from public,anon,authenticated;
grant execute on function public.complete_onboarding(text,text,text,text,text,integer) to authenticated;

create function public.join_class_by_code(p_code text) returns uuid language plpgsql security definer set search_path='' as $$
declare c public.classes; s public.subscriptions; occupied integer; existing boolean;
begin
 if auth.uid() is null or not private.has_role('student') then raise exception 'Student authentication required' using errcode='42501'; end if;
 select * into c from public.classes where join_code=upper(trim(p_code)) and is_active;
 if not found then raise exception 'Class not found' using errcode='P0002'; end if;
 -- A single teacher-wide serialization point makes distinct-student counting atomic.
 select * into s from public.subscriptions where teacher_id=c.teacher_id for update;
 if not found or s.status <> 'active' or s.expires_at <= now() then raise exception 'Teacher subscription is inactive' using errcode='P0001'; end if;
 -- Recheck after waiting for the lock: a teacher may have archived the class.
 perform 1 from public.classes where id=c.id and is_active for share;
 if not found then raise exception 'Class not found' using errcode='P0002'; end if;
 select exists(select 1 from public.class_members m join public.classes cl on cl.id=m.class_id where cl.teacher_id=c.teacher_id and m.student_id=auth.uid()) into existing;
 if not existing then
  select count(distinct m.student_id) into occupied from public.class_members m join public.classes cl on cl.id=m.class_id where cl.teacher_id=c.teacher_id;
  if occupied >= s.max_students then raise exception 'This class has reached its seat limit. Please contact your teacher.' using errcode='P0001',detail='seat_limit'; end if;
 end if;
 insert into public.class_members(class_id,student_id) values(c.id,auth.uid()) on conflict(class_id,student_id) do nothing;
 return c.id;
end $$;
revoke all on function public.join_class_by_code(text) from public,anon,authenticated;
grant execute on function public.join_class_by_code(text) to authenticated;

create function private.validate_question_arrays() returns trigger language plpgsql security definer set search_path='' as $$
declare ids uuid[]; rw uuid[]; math uuid[];
begin
 if tg_table_name='mock_exams' then
  rw:=new.rw_m1_ids||new.rw_m2_easy_ids||new.rw_m2_hard_ids;
  math:=new.math_m1_ids||new.math_m2_easy_ids||new.math_m2_hard_ids; ids:=rw||math;
  if least(cardinality(new.rw_m1_ids),cardinality(new.rw_m2_easy_ids),cardinality(new.rw_m2_hard_ids),cardinality(new.math_m1_ids),cardinality(new.math_m2_easy_ids),cardinality(new.math_m2_hard_ids)) < 1 then raise exception 'Every mock module needs questions'; end if;
  if exists(select 1 from public.questions where id=any(rw) and section<>'reading_writing') or exists(select 1 from public.questions where id=any(math) and section<>'math') then raise exception 'Question section does not match module'; end if;
 else ids:=new.question_ids;
 end if;
 if cardinality(ids) <> (select count(distinct x) from unnest(ids) x) then raise exception 'Duplicate or null question ID'; end if;
 if cardinality(ids) <> (select count(*) from public.questions where id=any(ids)) then raise exception 'Unknown question ID'; end if;
 return new;
end $$;
revoke all on function private.validate_question_arrays() from public,anon,authenticated;
create trigger validate_mock_questions before insert or update on public.mock_exams for each row execute function private.validate_question_arrays();
create trigger validate_assignment_questions before insert or update on public.assignments for each row execute function private.validate_question_arrays();
create trigger validate_live_questions before insert or update on public.live_sessions for each row execute function private.validate_question_arrays();

create function private.grade_user_answer() returns trigger language plpgsql security definer set search_path='' as $$
declare correct text; a public.assignments; attempt public.mock_attempts; exam public.mock_exams; module_ids uuid[]; submission public.assignment_submissions;
begin
 if not exists(select 1 from public.profiles where id=new.user_id and role='student') then raise exception 'Student required' using errcode='42501'; end if;
 select correct_option into strict correct from public.questions where id=new.question_id;
 new.is_correct := coalesce(new.selected_option=correct,false);
 new.created_at := now();
 if new.assignment_id is not null then
  select * into strict a from public.assignments where id=new.assignment_id;
  if not private.in_class(a.class_id,new.user_id) or not exists(select 1 from public.class_members where class_id=a.class_id and student_id=new.user_id) then raise exception 'Not enrolled in this assignment' using errcode='42501'; end if;
  if not new.question_id=any(a.question_ids) then raise exception 'Question is not in assignment' using errcode='42501'; end if;
  if a.deadline is not null and a.deadline < now() then raise exception 'Assignment deadline passed'; end if;
  insert into public.assignment_submissions(assignment_id,student_id) values(a.id,new.user_id) on conflict do nothing;
  select * into submission from public.assignment_submissions where assignment_id=a.id and student_id=new.user_id for update;
  if submission.status='completed' then raise exception 'Assignment already submitted'; end if;
 elsif new.mock_attempt_id is not null then
  select * into strict attempt from public.mock_attempts where id=new.mock_attempt_id for update;
  if attempt.user_id<>new.user_id or attempt.status<>'in_progress' then raise exception 'Invalid mock attempt' using errcode='42501'; end if;
  if attempt.module_deadline is not null and now() > attempt.module_deadline then raise exception 'Module time expired'; end if;
  select * into strict exam from public.mock_exams where id=attempt.mock_exam_id;
  module_ids:=case attempt.current_module
   when 'rw_m1' then exam.rw_m1_ids when 'rw_m2' then case when attempt.rw_route='hard' then exam.rw_m2_hard_ids else exam.rw_m2_easy_ids end
   when 'math_m1' then exam.math_m1_ids when 'math_m2' then case when attempt.math_route='hard' then exam.math_m2_hard_ids else exam.math_m2_easy_ids end else '{}'::uuid[] end;
  if not new.question_id=any(module_ids) then raise exception 'Question is not in current module' using errcode='42501'; end if;
 end if;
 return new;
end $$;
revoke all on function private.grade_user_answer() from public,anon,authenticated;
create trigger grade_user_answer before insert on public.user_answers for each row execute function private.grade_user_answer();

create function public.auto_add_mistake() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if not new.is_correct then
  insert into public.mistake_bank(user_id,question_id,times_missed,is_mastered,updated_at) values(new.user_id,new.question_id,1,false,now())
  on conflict(user_id,question_id) do update set times_missed=public.mistake_bank.times_missed+1,is_mastered=false,updated_at=now();
 end if;
 return new;
end $$;
revoke all on function public.auto_add_mistake() from public,anon,authenticated;
create trigger auto_add_mistake after insert on public.user_answers for each row execute function public.auto_add_mistake();

create function public.update_student_streak() returns trigger language plpgsql security definer set search_path='' as $$
declare today date := (now() at time zone 'Asia/Tashkent')::date; p public.profiles; award integer:=0;
begin
 select * into strict p from public.profiles where id=new.user_id for update;
 -- One XP award per correctly solved question, not per retry/request.
 if new.is_correct and not exists(select 1 from public.user_answers where user_id=new.user_id and question_id=new.question_id and is_correct and id<>new.id) then award:=10; end if;
 update public.profiles set xp=xp+award,
  streak_days=case when last_active_date=today then streak_days when last_active_date=today-1 then streak_days+1 else 1 end,
  last_active_date=today where id=new.user_id;
 return new;
end $$;
revoke all on function public.update_student_streak() from public,anon,authenticated;
create trigger update_student_streak after insert on public.user_answers for each row execute function public.update_student_streak();

create function public.submit_assignment(p_assignment_id uuid) returns public.assignment_submissions language plpgsql security definer set search_path='' as $$
declare a public.assignments; s public.assignment_submissions; n integer; correct integer; duration integer;
begin
 if not private.has_role('student') then raise exception 'Student required' using errcode='42501'; end if;
 select * into strict a from public.assignments where id=p_assignment_id;
 if not exists(select 1 from public.class_members where class_id=a.class_id and student_id=auth.uid()) then raise exception 'Not enrolled' using errcode='42501'; end if;
 insert into public.assignment_submissions(assignment_id,student_id) values(a.id,auth.uid()) on conflict do nothing;
 select * into strict s from public.assignment_submissions where assignment_id=a.id and student_id=auth.uid() for update;
 if s.status='completed' then return s; end if;
 select count(*),count(*) filter(where is_correct),coalesce(sum(time_spent_sec),0) into n,correct,duration from public.user_answers where assignment_id=a.id and user_id=auth.uid();
 if n <> cardinality(a.question_ids) then raise exception 'Answer every question before submitting'; end if;
 update public.assignment_submissions set status='completed',score_percent=round(100.0*correct/n,2),correct_count=correct,total_count=n,total_time_sec=duration,completed_at=now() where id=s.id returning * into s;
 return s;
end $$;
revoke all on function public.submit_assignment(uuid) from public,anon,authenticated;
grant execute on function public.submit_assignment(uuid) to authenticated;

create function private.initialize_mock_timer() returns trigger language plpgsql set search_path='' as $$
declare n integer;
begin
 select cardinality(rw_m1_ids) into n from public.mock_exams where id=new.mock_exam_id;
 new.module_deadline:=now()+make_interval(secs=>ceil(1920.0*n/27)::integer);
 return new;
end $$;
-- Needs access to mock_exams for the invoker, already readable by authenticated.
create trigger initialize_mock_timer before insert on public.mock_attempts for each row execute function private.initialize_mock_timer();
revoke all on function private.initialize_mock_timer() from public,anon,authenticated;

create function public.save_mock_progress(p_attempt_id uuid,p_progress jsonb) returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or octet_length(p_progress::text)>200000 then raise exception 'Invalid progress' using errcode='22023'; end if;
 update public.mock_attempts set progress_json=p_progress where id=p_attempt_id and user_id=auth.uid() and status='in_progress';
 if not found then raise exception 'Attempt not found' using errcode='42501'; end if;
end $$;
revoke all on function public.save_mock_progress(uuid,jsonb) from public,anon,authenticated;
grant execute on function public.save_mock_progress(uuid,jsonb) to authenticated;

create function public.advance_mock_module(p_attempt_id uuid) returns public.mock_attempts language plpgsql security definer set search_path='' as $$
declare a public.mock_attempts; e public.mock_exams; ids uuid[]; total integer; correct integer; m1correct integer; m1total integer; route text; section_score integer; seconds integer;
begin
 select * into a from public.mock_attempts where id=p_attempt_id and user_id=auth.uid() for update;
 if not found then raise exception 'Attempt not found' using errcode='42501'; end if;
 if a.status<>'in_progress' then raise exception 'Attempt is not active'; end if;
 select * into strict e from public.mock_exams where id=a.mock_exam_id;
 ids:=case a.current_module when 'rw_m1' then e.rw_m1_ids when 'rw_m2' then case when a.rw_route='hard' then e.rw_m2_hard_ids else e.rw_m2_easy_ids end when 'math_m1' then e.math_m1_ids else case when a.math_route='hard' then e.math_m2_hard_ids else e.math_m2_easy_ids end end;
 select count(*),count(*) filter(where is_correct) into total,correct from public.user_answers where mock_attempt_id=a.id and question_id=any(ids);
 if total<cardinality(ids) and now()<a.module_deadline then raise exception 'Answer every question or wait for the timer'; end if;
 if a.current_module in ('rw_m1','math_m1') then
  route:=case when correct::numeric/cardinality(ids)>=0.65 then 'hard' else 'easy' end;
  if a.current_module='rw_m1' then a.rw_route:=route; a.current_module:='rw_m2'; ids:=case when route='hard' then e.rw_m2_hard_ids else e.rw_m2_easy_ids end;
  else a.math_route:=route; a.current_module:='math_m2'; ids:=case when route='hard' then e.math_m2_hard_ids else e.math_m2_easy_ids end; end if;
 else
  if a.current_module='rw_m2' then route:=a.rw_route; m1total:=cardinality(e.rw_m1_ids); select count(*) into m1correct from public.user_answers where mock_attempt_id=a.id and question_id=any(e.rw_m1_ids) and is_correct;
  else route:=a.math_route; m1total:=cardinality(e.math_m1_ids); select count(*) into m1correct from public.user_answers where mock_attempt_id=a.id and question_id=any(e.math_m1_ids) and is_correct; end if;
  if route='easy' then section_score:=least(620,greatest(200,(round((200+420.0*(m1correct+correct)/(m1total+cardinality(ids)))/10)*10)::integer));
  else section_score:=least(800,greatest(450,(round((450+350.0*(m1correct+correct)/(m1total+cardinality(ids)))/10)*10)::integer)); end if;
  if a.current_module='rw_m2' then a.rw_score:=section_score; a.current_module:='math_m1'; ids:=e.math_m1_ids;
  else a.math_score:=section_score; a.total_score:=a.rw_score+a.math_score; a.current_module:='finished'; a.status:='completed'; a.completed_at:=now(); end if;
 end if;
 seconds:=case when a.current_module like 'rw_%' then ceil(1920.0*cardinality(ids)/27)::integer else ceil(2100.0*cardinality(ids)/22)::integer end;
 update public.mock_attempts set rw_route=a.rw_route,math_route=a.math_route,rw_score=a.rw_score,math_score=a.math_score,total_score=a.total_score,current_module=a.current_module,status=a.status,completed_at=a.completed_at,module_started_at=now(),module_deadline=case when a.status='completed' then null else now()+make_interval(secs=>seconds) end,progress_json='{}' where id=a.id returning * into a;
 return a;
end $$;
revoke all on function public.advance_mock_module(uuid) from public,anon,authenticated;
grant execute on function public.advance_mock_module(uuid) to authenticated;

create function public.join_live_by_pin(p_pin text,p_nickname text) returns uuid language plpgsql security definer set search_path='' as $$
declare s public.live_sessions; participant uuid;
begin
 if auth.uid() is null then raise exception 'Start an anonymous session first' using errcode='42501'; end if;
 select * into s from public.live_sessions where pin_code=trim(p_pin) for share;
 if not found then raise exception 'Battle not found' using errcode='22023'; end if;
 if s.status<>'lobby' then raise exception 'Battle has already started'; end if;
 if s.class_id is not null and not private.in_class(s.class_id) then raise exception 'Class members only' using errcode='42501'; end if;
 insert into public.live_participants(session_id,user_id,nickname) values(s.id,auth.uid(),trim(p_nickname))
 on conflict(session_id,user_id) do update set nickname=excluded.nickname returning id into participant;
 return participant;
end $$;
revoke all on function public.join_live_by_pin(text,text) from public,anon,authenticated;
grant execute on function public.join_live_by_pin(text,text) to authenticated;

create function public.submit_live_answer(p_session_id uuid,p_selected_option text) returns jsonb language plpgsql security definer set search_path='' as $$
declare s public.live_sessions; p public.live_participants; correct text; elapsed numeric; points integer:=0; next_streak integer:=0;
begin
 if auth.uid() is null or p_selected_option not in ('A','B','C','D') or p_selected_option is null then raise exception 'Invalid answer' using errcode='22023'; end if;
 select * into strict s from public.live_sessions where id=p_session_id for share;
 select * into p from public.live_participants where session_id=s.id and user_id=auth.uid() for update;
 if not found then raise exception 'Not a participant' using errcode='42501'; end if;
 if s.status<>'question' or s.question_started_at is null or clock_timestamp()>s.question_started_at+make_interval(secs=>s.seconds_per_question) then raise exception 'Question is closed'; end if;
 if p.last_answered_index>=s.current_question_index then raise exception 'Answer already locked'; end if;
 select correct_option into strict correct from public.questions where id=s.question_ids[s.current_question_index+1];
 if p_selected_option=correct then
  elapsed:=least(s.seconds_per_question,greatest(0,extract(epoch from (clock_timestamp()-s.question_started_at))));
  points:=1000+round(500*(s.seconds_per_question-elapsed)/s.seconds_per_question)::integer+least(p.streak*100,500);
  next_streak:=p.streak+1;
 end if;
 update public.live_participants set score=score+points,streak=next_streak,last_answer_option=p_selected_option,last_answer_correct=(p_selected_option=correct),last_answered_index=s.current_question_index where id=p.id;
 return jsonb_build_object('locked',true,'question_index',s.current_question_index);
end $$;
revoke all on function public.submit_live_answer(uuid,text) from public,anon,authenticated;
grant execute on function public.submit_live_answer(uuid,text) to authenticated;

create function public.live_results(p_session_id uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare s public.live_sessions; result jsonb;
begin
 select * into strict s from public.live_sessions where id=p_session_id;
 if not private.in_live(s.id) then raise exception 'Not a participant' using errcode='42501'; end if;
 if s.status not in ('reveal','leaderboard','finished') then raise exception 'Results are not revealed' using errcode='42501'; end if;
 select jsonb_build_object('correct_option',q.correct_option,'explanation',q.explanation,
 'distribution',(select jsonb_build_object('A',count(*) filter(where last_answer_option='A'),'B',count(*) filter(where last_answer_option='B'),'C',count(*) filter(where last_answer_option='C'),'D',count(*) filter(where last_answer_option='D')) from public.live_participants where session_id=s.id and last_answered_index=s.current_question_index),
 'top5',(select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb) from (select id,nickname,score,streak from public.live_participants where session_id=s.id order by score desc,joined_at limit 5) r))
 into result from public.questions q where q.id=s.question_ids[s.current_question_index+1];
 return result;
end $$;
revoke all on function public.live_results(uuid) from public,anon,authenticated;
grant execute on function public.live_results(uuid) to authenticated;

-- Helpers are not directly callable through PostgREST (private is not exposed).
-- Service-role callers need all declared application functions too.
grant usage on schema private to service_role;
grant execute on all functions in schema private to service_role;
grant execute on all functions in schema public to service_role;
