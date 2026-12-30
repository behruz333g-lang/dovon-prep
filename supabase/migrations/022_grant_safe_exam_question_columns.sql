-- ============================================================================
-- Migration 022: Grant SELECT on safe non-answer columns added after column lockdown
-- ============================================================================

GRANT SELECT (
  visual_map_json,
  passage_group_id,
  passage_title,
  order_index
) ON public.exam_questions TO authenticated;

GRANT SELECT (
  canonical_skill_rank
) ON public.questions TO authenticated;
