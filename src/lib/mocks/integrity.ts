/** Official Digital SAT size of every module. The database refuses to publish anything else. */
const RW_MODULE = 27;
const MATH_MODULE = 22;

interface SatModules {
  rw_m1_ids: string[];
  rw_m2_easy_ids: string[];
  rw_m2_hard_ids: string[];
  math_m1_ids: string[];
  math_m2_easy_ids: string[];
  math_m2_hard_ids: string[];
}

/** True when both adaptive routes give 54 Reading and Writing + 44 Math questions. */
export function isFullSatMock(m: SatModules): boolean {
  return (
    [m.rw_m1_ids, m.rw_m2_easy_ids, m.rw_m2_hard_ids].every((ids) => ids.length === RW_MODULE) &&
    [m.math_m1_ids, m.math_m2_easy_ids, m.math_m2_hard_ids].every((ids) => ids.length === MATH_MODULE)
  );
}

/** True for 40 Listening + 40 Reading questions, 2 Writing tasks and 2 Speaking sets. */
export function isFullIeltsMock(m: {
  listening_question_ids: string[];
  reading_question_ids: string[];
  writing_prompt_ids: string[];
  speaking_prompt_ids: string[];
}): boolean {
  return (
    m.listening_question_ids.length === 40 &&
    m.reading_question_ids.length === 40 &&
    m.writing_prompt_ids.length === 2 &&
    m.speaking_prompt_ids.length === 2
  );
}
