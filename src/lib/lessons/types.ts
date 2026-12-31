import { z } from "zod";

export const LESSON_TRACKS = [
  { id: "sat_grammar", exam: "sat", title: "Grammar & Transitions", description: "Standard English Conventions and Expression of Ideas" },
  { id: "sat_reading", exam: "sat", title: "Reading Comprehension", description: "Craft and Structure, Information and Ideas" },
  { id: "sat_math", exam: "sat", title: "Math & Desmos", description: "Algebra, Advanced Math, Data Analysis, Geometry" },
  { id: "ielts", exam: "ielts", title: "IELTS Academic: All Skills", description: "Reading, Listening, Writing and Speaking" },
] as const;

export type LessonExam = "sat" | "ielts";

/** Must match c_pass_score and the array length in public.submit_lesson_quiz. */
export const QUIZ_PASS_SCORE = 4;
export const QUIZ_LENGTH = 5;

export interface LessonListItem {
  id: string;
  slug: string;
  track: string;
  title: string;
  summary: string;
  orderIndex: number;
  requiredPlan: string;
  readingMinutes: number;
  bestScore: number | null;
  completed: boolean;
}

const quizQuestionSchema = z.object({ prompt: z.string(), options: z.array(z.string()) });
export type LessonQuizQuestion = z.infer<typeof quizQuestionSchema>;

/** Result of public.get_lesson. */
export const lessonDetailSchema = z.object({
  id: z.string(),
  slug: z.string(),
  exam_type: z.string(),
  track: z.string(),
  domain: z.string(),
  title: z.string(),
  summary: z.string(),
  order_index: z.number(),
  required_plan: z.string(),
  reading_minutes: z.number(),
  outline: z.array(z.string()),
  locked: z.boolean(),
  content_markdown: z.string().nullable(),
  quiz: z.array(quizQuestionSchema),
  progress: z
    .object({ attempts: z.number(), best_score: z.number(), completed_at: z.string().nullable() })
    .nullable(),
});
export type LessonDetail = z.infer<typeof lessonDetailSchema>;

/** Result of public.submit_lesson_quiz. `answer` is null while the key stays hidden. */
export const quizResultSchema = z.object({
  score: z.number(),
  passed: z.boolean(),
  xp_awarded: z.number(),
  completed: z.boolean(),
  attempts: z.number(),
  results: z.array(
    z.object({ is_correct: z.boolean(), answer: z.number().nullable(), explanation: z.string().nullable() }),
  ),
});
export type QuizResult = z.infer<typeof quizResultSchema>;

export function lessonHref(exam: string, slug: string): string {
  return exam === "ielts" ? `/ielts/lessons/${slug}` : `/lessons/${slug}`;
}
