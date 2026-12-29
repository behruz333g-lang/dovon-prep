-- ============================================================================
-- Dovon Prep — Safe Demo Data Cleanup Script (DO NOT RUN AUTOMATICALLY)
-- ============================================================================
-- Purpose: Removes ONLY leftover test/demo student attempts, chats, and
--          temporary sessions before opening to real production users.
--          Preserves 100% of official questions, mocks, vocabulary, lessons,
--          contests, and user profiles.
--
-- Usage:   Review carefully, uncomment the DELETE statements you want, and run
--          manually in Supabase SQL Editor (`guwkwfjyrxhrqrpotrhy`).
-- ============================================================================

-- BEGIN;

-- 1. Clear leftover test practice & mock attempts
-- DELETE FROM public.user_answers;
-- DELETE FROM public.mock_attempts;
-- DELETE FROM public.exam_user_answers;
-- DELETE FROM public.multi_exam_attempts;
-- DELETE FROM public.mistake_bank;

-- 2. Clear leftover test Writing & Speaking AI submissions
-- DELETE FROM public.writing_submissions;
-- DELETE FROM public.speaking_attempts;

-- 3. Clear leftover test AI Tutor, Feynman, QOTD, and Study Activity logs
-- DELETE FROM public.ai_tutor_conversations;
-- DELETE FROM public.feynman_sessions;
-- DELETE FROM public.qotd_attempts;
-- DELETE FROM public.daily_study_activity;
-- DELETE FROM public.daily_study_plans;
-- DELETE FROM public.adaptive_study_roadmaps;
-- DELETE FROM public.ai_usage_logs;

-- 4. Clear leftover test Live Battle & Contest test entries
-- DELETE FROM public.live_participants;
-- DELETE FROM public.live_sessions;
-- DELETE FROM public.contest_entries;

-- 5. Clear leftover test class chat messages
-- DELETE FROM public.class_messages;

-- COMMIT;
