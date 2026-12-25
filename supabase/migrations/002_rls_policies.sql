-- Helpers deliberately bypass RLS to prevent classes <-> class_members recursion.
-- Each returns only a boolean and fixes search_path. No definer function accepts SQL.
create function private.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;
create function private.has_role(p_role text) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.profiles where id = auth.uid() and role = p_role)
$$;
create function private.owns_class(p_class uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.classes where id = p_class and teacher_id = auth.uid())
$$;
create function private.in_class(p_class uuid, p_user uuid default auth.uid()) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.classes c where c.id = p_class and (c.teacher_id = p_user or exists(select 1 from public.class_members m where m.class_id = c.id and m.student_id = p_user)))
$$;
create function private.teaches(p_student uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.classes c join public.class_members m on m.class_id=c.id where c.teacher_id=auth.uid() and m.student_id=p_student)
$$;
create function private.owns_assignment(p_assignment uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.assignments where id=p_assignment and teacher_id=auth.uid())
$$;
create function private.can_message(p_class uuid,p_sender uuid,p_recipient uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select p_sender=auth.uid() and private.in_class(p_class,p_sender)
 and (p_recipient is null or (p_recipient <> p_sender and private.in_class(p_class,p_recipient)
 and exists(select 1 from public.classes where id=p_class and teacher_id in (p_sender,p_recipient))))
$$;
create function private.in_live(p_session uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.live_sessions s where s.id=p_session and (s.host_id=auth.uid()
 or exists(select 1 from public.live_participants p where p.session_id=s.id and p.user_id=auth.uid())))
$$;
revoke all on all functions in schema private from public;
grant usage on schema private to anon,authenticated;
grant execute on all functions in schema private to authenticated;

do $$ declare t text; begin
 foreach t in array array['profiles','subscriptions','subscription_requests','classes','class_members','questions','mock_exams','mock_attempts','articles','lessons','saved_words','assignments','assignment_submissions','user_answers','mistake_bank','class_messages','live_sessions','live_participants','lesson_progress','article_annotations'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon,authenticated',t);
  execute format('grant all on public.%I to service_role',t);
 end loop;
end $$;

grant select on public.profiles to anon,authenticated;
grant update(full_name,username,avatar_url,bio,country,target_score) on public.profiles to authenticated;
create policy profile_read on public.profiles for select using (true);
create policy profile_update_self on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());

grant select,insert,update,delete on public.subscriptions to authenticated;
create policy subscription_read on public.subscriptions for select to authenticated using (teacher_id=auth.uid() or private.is_admin());
create policy subscription_admin on public.subscriptions for all to authenticated using (private.is_admin()) with check (private.is_admin());
grant select on public.subscription_requests to authenticated;
grant insert(teacher_id,requested_plan,telegram_username,phone,notes) on public.subscription_requests to authenticated;
grant update(status) on public.subscription_requests to authenticated;
create policy request_read on public.subscription_requests for select to authenticated using (teacher_id=auth.uid() or private.is_admin());
create policy request_insert on public.subscription_requests for insert to authenticated with check (teacher_id=auth.uid() and private.has_role('teacher') and status='pending');
create policy request_admin on public.subscription_requests for update to authenticated using (private.is_admin()) with check (private.is_admin());

grant select,delete on public.classes to authenticated;
grant insert(teacher_id,name,description,is_active) on public.classes to authenticated;
grant update(name,description,is_active) on public.classes to authenticated;
create policy classes_read on public.classes for select to authenticated using (teacher_id=auth.uid() or private.in_class(id) or private.is_admin());
create policy classes_insert on public.classes for insert to authenticated with check (teacher_id=auth.uid() and private.has_role('teacher'));
create policy classes_update on public.classes for update to authenticated using (teacher_id=auth.uid() and private.has_role('teacher')) with check (teacher_id=auth.uid());
create policy classes_delete on public.classes for delete to authenticated using (teacher_id=auth.uid() and private.has_role('teacher'));
grant select,delete on public.class_members to authenticated;
create policy members_read on public.class_members for select to authenticated using (private.in_class(class_id) or private.is_admin());
create policy members_delete on public.class_members for delete to authenticated using (student_id=auth.uid() or private.owns_class(class_id));
-- No INSERT/UPDATE grant: join_class_by_code is the only user-facing enrollment seam.

grant select(id,section,domain,skill,difficulty,passage,question_text,options_json,is_math) on public.questions to authenticated;
grant insert,update,delete on public.questions to authenticated;
create policy questions_read on public.questions for select to authenticated using (true);
create policy questions_admin on public.questions for all to authenticated using (private.is_admin()) with check (private.is_admin());
do $$ declare t text; begin
 foreach t in array array['articles','lessons','mock_exams'] loop
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy content_read on public.%I for select to authenticated using (true)',t);
  execute format('create policy content_admin on public.%I for all to authenticated using (private.is_admin()) with check (private.is_admin())',t);
 end loop;
end $$;

grant select on public.mock_attempts to authenticated;
grant insert(user_id,mock_exam_id) on public.mock_attempts to authenticated;
create policy attempt_read on public.mock_attempts for select to authenticated using (user_id=auth.uid() or private.teaches(user_id) or private.is_admin());
create policy attempt_insert on public.mock_attempts for insert to authenticated with check (user_id=auth.uid() and private.has_role('student'));

do $$ declare t text; begin
 foreach t in array array['saved_words','lesson_progress','article_annotations'] loop
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy owner_all on public.%I for all to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid() and private.has_role(''student''))',t);
 end loop;
end $$;
grant select on public.mistake_bank to authenticated;
grant update(is_mastered) on public.mistake_bank to authenticated;
grant delete on public.mistake_bank to authenticated;
create policy mistake_read on public.mistake_bank for select to authenticated using (user_id=auth.uid());
create policy mistake_update on public.mistake_bank for update to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy mistake_delete on public.mistake_bank for delete to authenticated using (user_id=auth.uid());

grant select,insert,update,delete on public.assignments to authenticated;
create policy assignment_read on public.assignments for select to authenticated using (private.in_class(class_id) or private.is_admin());
create policy assignment_manage on public.assignments for all to authenticated using (teacher_id=auth.uid() and private.owns_class(class_id)) with check (teacher_id=auth.uid() and private.has_role('teacher') and private.owns_class(class_id));
grant select on public.assignment_submissions to authenticated;
create policy submission_read on public.assignment_submissions for select to authenticated using (student_id=auth.uid() or private.owns_assignment(assignment_id) or private.is_admin());
grant select on public.user_answers to authenticated;
grant insert(user_id,question_id,assignment_id,mock_attempt_id,selected_option,is_correct,time_spent_sec,notes) on public.user_answers to authenticated;
grant update(notes) on public.user_answers to authenticated;
create policy answer_read on public.user_answers for select to authenticated using (user_id=auth.uid() or private.teaches(user_id) or private.is_admin());
create policy answer_insert on public.user_answers for insert to authenticated with check (user_id=auth.uid() and private.has_role('student'));
create policy answer_notes on public.user_answers for update to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());

grant select on public.class_messages to authenticated;
grant insert(class_id,sender_id,recipient_id,content,image_url,shared_question_id) on public.class_messages to authenticated;
grant delete on public.class_messages to authenticated;
create policy message_read on public.class_messages for select to authenticated using (private.in_class(class_id) and (recipient_id is null or auth.uid() in (sender_id,recipient_id)));
create policy message_send on public.class_messages for insert to authenticated with check (private.can_message(class_id,sender_id,recipient_id));
create policy message_delete on public.class_messages for delete to authenticated using (sender_id=auth.uid() or private.owns_class(class_id));

grant select on public.live_sessions to authenticated;
grant insert(host_id,class_id,question_ids,seconds_per_question) on public.live_sessions to authenticated;
grant update(status,current_question_index,question_started_at) on public.live_sessions to authenticated;
grant delete on public.live_sessions to authenticated;
create policy live_read on public.live_sessions for select to authenticated using (host_id=auth.uid() or private.in_live(id) or (class_id is not null and private.in_class(class_id)) or private.is_admin());
create policy live_insert on public.live_sessions for insert to authenticated with check (host_id=auth.uid() and private.has_role('teacher') and (class_id is null or private.owns_class(class_id)));
create policy live_update on public.live_sessions for update to authenticated using (host_id=auth.uid()) with check (host_id=auth.uid() and (class_id is null or private.owns_class(class_id)));
create policy live_delete on public.live_sessions for delete to authenticated using (host_id=auth.uid());
-- Score/streak also stay private: score deltas would disclose correctness before reveal.
grant select(id,session_id,user_id,nickname,joined_at) on public.live_participants to authenticated;
create policy participant_read on public.live_participants for select to authenticated using (private.in_live(session_id));
-- Guests use anonymous Auth (no sign-up/account required); joining/scoring is a checked RPC.

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values
 ('avatars','avatars',true,2097152,array['image/jpeg','image/png','image/webp']),
 ('chat-media','chat-media',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
create function private.can_access_chat_object(p_name text,p_write boolean) returns boolean language plpgsql stable security definer set search_path='' as $$
declare parts text[]; c uuid; sender uuid; recipient uuid;
begin
 parts := string_to_array(p_name,'/');
 if array_length(parts,1) <> 4 or parts[4] = '' then return false; end if;
 c:=parts[1]::uuid; sender:=parts[2]::uuid;
 if parts[3] <> 'group' then recipient:=parts[3]::uuid; end if;
 if not private.in_class(c) or not private.in_class(c,sender) then return false; end if;
 if recipient is not null and (not private.in_class(c,recipient) or not exists(select 1 from public.classes where id=c and teacher_id in(sender,recipient))) then return false; end if;
 return (not p_write or sender=auth.uid()) and (recipient is null or auth.uid() in(sender,recipient));
exception when invalid_text_representation then return false;
end $$;
revoke all on function private.can_access_chat_object(text,boolean) from public;
grant execute on function private.can_access_chat_object(text,boolean) to authenticated;
create policy avatar_read on storage.objects for select to public using (bucket_id='avatars');
create policy avatar_insert on storage.objects for insert to authenticated with check (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy avatar_update on storage.objects for update to authenticated using (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text) with check (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy avatar_delete on storage.objects for delete to authenticated using (bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);
create policy chat_image_read on storage.objects for select to authenticated using (bucket_id='chat-media' and private.can_access_chat_object(name,false));
create policy chat_image_insert on storage.objects for insert to authenticated with check (bucket_id='chat-media' and private.can_access_chat_object(name,true));
create policy chat_image_delete on storage.objects for delete to authenticated using (bucket_id='chat-media' and private.can_access_chat_object(name,true));
-- Immutable chat uploads avoid replacing an attachment after sending.

create function private.can_join_topic(p_topic text) returns boolean language plpgsql stable security definer set search_path='' as $$
declare parts text[]; c uuid;
begin
 if p_topic like 'class:%' then
  parts:=string_to_array(p_topic,':'); c:=parts[2]::uuid;
  if array_length(parts,1)=2 then return private.in_class(c); end if;
  if array_length(parts,1)=5 and parts[3]='dm' then
   return auth.uid() in(parts[4]::uuid,parts[5]::uuid) and private.in_class(c) and private.in_class(c,parts[4]::uuid) and private.in_class(c,parts[5]::uuid)
    and exists(select 1 from public.classes where id=c and teacher_id in(parts[4]::uuid,parts[5]::uuid));
  end if;
 elsif p_topic like 'live-battle:%' then
  return exists(select 1 from public.live_sessions s where s.pin_code=substr(p_topic,13) and private.in_live(s.id));
 end if;
 return false;
exception when invalid_text_representation then return false;
end $$;
create function private.can_broadcast_topic(p_topic text) returns boolean language sql stable security definer set search_path='' as $$
 select case when p_topic like 'live-battle:%' then exists(select 1 from public.live_sessions where pin_code=substr(p_topic,13) and host_id=auth.uid()) else private.can_join_topic(p_topic) end
$$;
revoke all on function private.can_join_topic(text),private.can_broadcast_topic(text) from public;
grant execute on function private.can_join_topic(text),private.can_broadcast_topic(text) to authenticated;
create policy private_channel_read on realtime.messages for select to authenticated using (private.can_join_topic(realtime.topic()));
create policy private_channel_write on realtime.messages for insert to authenticated with check (
 (extension='presence' and private.can_join_topic(realtime.topic()))
 or (extension='broadcast' and private.can_broadcast_topic(realtime.topic()))
);
-- Database changes carry their own RLS, including sender/recipient-only DMs.
alter publication supabase_realtime add table public.class_messages,public.live_sessions;
