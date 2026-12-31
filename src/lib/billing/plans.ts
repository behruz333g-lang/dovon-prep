/** Plans and USD prices in one place. Safe to import from client components. */
export type StudentPlanId = "pro" | "max";
export type TeacherPlanId = "starter" | "pro" | "academy";
export type BillingPlanId = StudentPlanId | `teacher_${TeacherPlanId}`;
export type BillingInterval = "month" | "year";

export const BILLING_PLAN_IDS = [
  "pro",
  "max",
  "teacher_starter",
  "teacher_pro",
  "teacher_academy",
] as const satisfies readonly BillingPlanId[];

export const STUDENT_PRICES_USD: Record<StudentPlanId, Record<BillingInterval, number>> = {
  pro: { month: 17, year: 149 },
  max: { month: 35, year: 299 },
};

export const TEACHER_PLANS: Record<TeacherPlanId, { name: string; seats: number; priceUsd: number }> = {
  starter: { name: "Starter Classroom", seats: 10, priceUsd: 49 },
  pro: { name: "Pro Classroom", seats: 25, priceUsd: 99 },
  academy: { name: "Academy", seats: 60, priceUsd: 199 },
};

export function isTeacherPlan(plan: BillingPlanId): boolean {
  return plan.startsWith("teacher_");
}
