import { z } from "zod";

// What the model must return (…Answer) and what we show (…Report).

const percent = z.number().min(0).max(100);

export const feynmanAnswerSchema = z.object({
  mastery_score: percent,
  clarity_score: percent,
  accuracy_score: percent,
  strengths: z.array(z.string()),
  gaps: z.array(z.string()).describe("Missing details or misconceptions"),
  summary: z.string().min(1),
  lesson_slugs: z.array(z.string()).describe("0-2 slugs copied from the lesson list"),
});

export interface FeynmanGradeReport {
  mastery_score: number;
  clarity_score: number;
  accuracy_score: number;
  strengths: string[];
  gaps: string[];
  summary: string;
  lessons: { title: string; href: string }[];
}
