-- Dovon Prep: authoritative data model. Privilege grants follow in 002.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;
revoke all on schema private from public;

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null default '' check (char_length(full_name) <= 120),
 username text unique check (username ~ '^[a-zA-Z0-9_]{3,30}$'),
 role text check (role in ('student','teacher','admin')),
 avatar_url text, bio text not null default '' check (char_length(bio) <= 1000),
 country text, target_score integer check (target_score between 800 and 1600 and target_score % 10 = 0),
 xp integer not null default 0 check (xp >= 0),
 streak_days integer not null default 0 check (streak_days >= 0),
 last_active_date date, onboarding_completed_at timestamptz,
 created_at timestamptz not null default now()
);
create table public.subscriptions (
 id uuid primary key default gen_random_uuid(),
 teacher_id uuid not null unique references public.profiles(id) on delete cascade,
 plan_name text not null check (plan_name in ('trial','starter','pro','center','markaz')),
 max_students integer not null check (max_students between 1 and 100000),
 status text not null default 'active' check (status in ('active','expired','cancelled')),
 expires_at timestamptz not null, updated_at timestamptz not null default now()
);
create table public.subscription_requests (
 id uuid primary key default gen_random_uuid(),
 teacher_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 requested_plan text not null check (requested_plan in ('starter','pro','center','markaz')),
 telegram_username text, phone text, notes text check (char_length(notes) <= 2000),
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 created_at timestamptz not null default now()
);
create table public.classes (
 id uuid primary key default gen_random_uuid(),
 teacher_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 120),
 description text not null default '',
 join_code text not null unique default upper(substr(encode(extensions.gen_random_bytes(6),'hex'),1,6)) check (join_code ~ '^[A-Z0-9]{6}$'),
 is_active boolean not null default true, created_at timestamptz not null default now(),
 unique (id,teacher_id)
);
create table public.class_members (
 id uuid not null unique default gen_random_uuid(),
 class_id uuid not null references public.classes(id) on delete cascade,
 student_id uuid not null references public.profiles(id) on delete cascade,
 joined_at timestamptz not null default now(), primary key (class_id,student_id)
);
create table public.questions (
 id uuid primary key default gen_random_uuid(),
 section text not null check (section in ('reading_writing','math')),
 domain text not null check (domain in ('Information and Ideas','Craft and Structure','Expression of Ideas','Standard English Conventions','Algebra','Advanced Math','Problem-Solving and Data Analysis','Geometry and Trigonometry')),
 skill text, difficulty text not null check (difficulty in ('easy','medium','hard')),
 passage text, question_text text not null,
 options_json jsonb not null check (jsonb_typeof(options_json) = 'object' and options_json ?& array['A','B','C','D'] and (options_json - 'A' - 'B' - 'C' - 'D') = '{}'::jsonb and jsonb_typeof(options_json->'A') = 'string' and jsonb_typeof(options_json->'B') = 'string' and jsonb_typeof(options_json->'C') = 'string' and jsonb_typeof(options_json->'D') = 'string'),
 correct_option text not null check (correct_option in ('A','B','C','D')),
 explanation text not null, is_math boolean not null default false,
 constraint question_section_domain check (
  (section = 'math' and is_math and domain in ('Algebra','Advanced Math','Problem-Solving and Data Analysis','Geometry and Trigonometry'))
  or (section = 'reading_writing' and not is_math and domain in ('Information and Ideas','Craft and Structure','Expression of Ideas','Standard English Conventions'))
 )
);
create table public.mock_exams (
 id uuid primary key default gen_random_uuid(), title text not null, description text not null default '',
 rw_m1_ids uuid[] not null, rw_m2_easy_ids uuid[] not null, rw_m2_hard_ids uuid[] not null,
 math_m1_ids uuid[] not null, math_m2_easy_ids uuid[] not null, math_m2_hard_ids uuid[] not null,
 created_at timestamptz not null default now()
);
create table public.mock_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 mock_exam_id uuid not null references public.mock_exams(id) on delete cascade,
 rw_score integer check (rw_score between 200 and 800 and rw_score % 10 = 0),
 math_score integer check (math_score between 200 and 800 and math_score % 10 = 0),
 total_score integer check (total_score between 400 and 1600 and total_score % 10 = 0),
 status text not null default 'in_progress' check (status in ('in_progress','completed','abandoned')),
 current_module text not null default 'rw_m1' check (current_module in ('rw_m1','rw_m2','math_m1','math_m2','finished')),
 rw_route text check (rw_route in ('easy','hard')), math_route text check (math_route in ('easy','hard')),
 module_started_at timestamptz not null default now(), module_deadline timestamptz,
 progress_json jsonb not null default '{}', started_at timestamptz not null default now(), completed_at timestamptz,
 check (total_score is null or total_score = rw_score + math_score),
 check (status <> 'completed' or (rw_score is not null and math_score is not null and completed_at is not null))
);
create table public.articles (
 id uuid primary key default gen_random_uuid(), title text not null, category text not null,
 content_markdown text not null, reading_time_min integer not null check (reading_time_min > 0),
 difficulty text not null check (difficulty in ('easy','medium','hard')), created_at timestamptz not null default now()
);
create table public.lessons (
 id uuid primary key default gen_random_uuid(), section text not null check (section in ('reading_writing','math')),
 domain text not null check (domain in ('Information and Ideas','Craft and Structure','Expression of Ideas','Standard English Conventions','Algebra','Advanced Math','Problem-Solving and Data Analysis','Geometry and Trigonometry')),
 title text not null, content_markdown text not null, order_index integer not null check (order_index >= 0)
);
create table public.saved_words (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 word text not null check (char_length(word) between 1 and 200), definition text, translation text,
 context_sentence text, is_mastered boolean not null default false, created_at timestamptz not null default now(),
 unique(user_id,word)
);
create table public.assignments (
 id uuid primary key default gen_random_uuid(), class_id uuid not null,
 teacher_id uuid not null default auth.uid(), title text not null, instructions text not null default '',
 question_ids uuid[] not null check (cardinality(question_ids) between 1 and 200),
 deadline timestamptz, created_at timestamptz not null default now(),
 foreign key (class_id,teacher_id) references public.classes(id,teacher_id) on delete cascade
);
create table public.assignment_submissions (
 id uuid primary key default gen_random_uuid(),
 assignment_id uuid not null references public.assignments(id) on delete cascade,
 student_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 status text not null default 'in_progress' check (status in ('in_progress','completed')),
 score_percent numeric(5,2) check (score_percent between 0 and 100),
 correct_count integer check (correct_count >= 0), total_count integer check (total_count >= 0),
 total_time_sec integer not null default 0 check (total_time_sec >= 0), completed_at timestamptz,
 unique(assignment_id,student_id),
 check (correct_count <= total_count),
 check (status <> 'completed' or (completed_at is not null and score_percent is not null))
);
create table public.user_answers (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 question_id uuid not null references public.questions(id) on delete cascade,
 assignment_id uuid references public.assignments(id) on delete cascade,
 mock_attempt_id uuid references public.mock_attempts(id) on delete cascade,
 selected_option text check (selected_option in ('A','B','C','D')), is_correct boolean not null default false,
 time_spent_sec integer not null default 0 check (time_spent_sec between 0 and 86400),
 notes text not null default '' check (char_length(notes) <= 10000),
 created_at timestamptz not null default now(),
 check (assignment_id is null or mock_attempt_id is null)
);
create unique index unique_assignment_answer on public.user_answers(user_id,assignment_id,question_id) where assignment_id is not null;
create unique index unique_mock_answer on public.user_answers(user_id,mock_attempt_id,question_id) where mock_attempt_id is not null;
create table public.mistake_bank (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
 question_id uuid not null references public.questions(id) on delete cascade,
 times_missed integer not null default 1 check (times_missed > 0),
 is_mastered boolean not null default false, updated_at timestamptz not null default now(), unique(user_id,question_id)
);
create table public.class_messages (
 id uuid primary key default gen_random_uuid(), class_id uuid not null references public.classes(id) on delete cascade,
 sender_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 recipient_id uuid references public.profiles(id) on delete cascade,
 content text not null default '' check (char_length(content) <= 10000),
 image_url text, shared_question_id uuid references public.questions(id) on delete cascade,
 created_at timestamptz not null default now(),
 check (char_length(trim(content)) > 0 or image_url is not null or shared_question_id is not null),
 check (recipient_id is null or recipient_id <> sender_id)
);
create table public.live_sessions (
 id uuid primary key default gen_random_uuid(), host_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 class_id uuid references public.classes(id) on delete cascade,
 pin_code text not null unique default lpad((floor(random()*1000000)::integer)::text,6,'0') check (pin_code ~ '^[0-9]{6}$'),
 status text not null default 'lobby' check (status in ('lobby','question','reveal','leaderboard','finished')),
 question_ids uuid[] not null check (cardinality(question_ids) between 1 and 100),
 current_question_index integer not null default 0 check (current_question_index >= 0),
 seconds_per_question integer not null default 30 check (seconds_per_question between 5 and 300),
 question_started_at timestamptz, created_at timestamptz not null default now()
);
create table public.live_participants (
 id uuid primary key default gen_random_uuid(), session_id uuid not null references public.live_sessions(id) on delete cascade,
 user_id uuid references public.profiles(id) on delete cascade, nickname text not null check (char_length(nickname) between 1 and 40),
 score integer not null default 0 check (score >= 0), streak integer not null default 0 check (streak >= 0),
 last_answer_option text check (last_answer_option in ('A','B','C','D')), last_answer_correct boolean,
 last_answered_index integer not null default -1, guest_token_hash text,
 joined_at timestamptz not null default now(), unique(session_id,user_id), unique(session_id,nickname)
);
create table public.lesson_progress (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 lesson_id uuid not null references public.lessons(id) on delete cascade, completed_at timestamptz not null default now(),
 unique(user_id,lesson_id)
);
create table public.article_annotations (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 article_id uuid not null references public.articles(id) on delete cascade,
 selected_text text not null check (char_length(selected_text) between 1 and 20000),
 start_offset integer not null check (start_offset >= 0), end_offset integer not null,
 color text not null default 'yellow' check (color in ('yellow','blue','pink')),
 note text not null default '' check (char_length(note) <= 10000), created_at timestamptz not null default now(),
 check (end_offset > start_offset)
);
create index idx_user_answers_user_q on public.user_answers(user_id,question_id);
create index idx_user_answers_assignment on public.user_answers(assignment_id,user_id) where assignment_id is not null;
create index idx_class_members_student on public.class_members(student_id,class_id);
create index idx_live_sessions_pin on public.live_sessions(pin_code);
create index idx_class_messages_class_created on public.class_messages(class_id,created_at desc);
create index idx_classes_teacher on public.classes(teacher_id);
create index idx_assignments_class on public.assignments(class_id,deadline);
create index idx_mock_attempts_user on public.mock_attempts(user_id,started_at desc);
create index idx_submissions_student on public.assignment_submissions(student_id);
create index idx_questions_filters on public.questions(section,domain,difficulty);
create index idx_live_participants_user on public.live_participants(user_id,session_id);
create index idx_annotations_user_article on public.article_annotations(user_id,article_id);
