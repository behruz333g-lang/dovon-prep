export type StudentAccessSource = "b2c_pro" | "b2b_class" | "free";
export type PlanTier = "free" | "pro" | "max";

/** The database sends this number for unlimited AI use (see get_student_access_status). */
export const UNLIMITED_QUOTA = 999999;

export interface StudentAccessStatus {
  tier: PlanTier;
  /** True for Pro and Max. Mocks also need `canAccessPlan`, because #36+ require Max. */
  has_full_access: boolean;
  access_source: StudentAccessSource;
  plan_name: string;
  b2b_class_name: string | null;
  expires_at: string | null;
  has_paid_subscription: boolean;
  ai_writing_used_today: number;
  ai_speaking_used_today: number;
  ai_ask_used_today: number;
  ai_feynman_used_today: number;
  ai_total_lifetime_used: number;
  ai_writing_limit: number;
  ai_speaking_limit: number;
  ai_ask_limit: number;
  ai_feynman_limit: number;
  ai_writing_remaining: number;
  ai_speaking_remaining: number;
  ai_ask_remaining: number;
  ai_feynman_remaining: number;
}

export const DEFAULT_FREE_ACCESS: StudentAccessStatus = {
  tier: "free",
  has_full_access: false,
  access_source: "free",
  plan_name: "free",
  b2b_class_name: null,
  expires_at: null,
  has_paid_subscription: false,
  ai_writing_used_today: 0,
  ai_speaking_used_today: 0,
  ai_ask_used_today: 0,
  ai_feynman_used_today: 0,
  ai_total_lifetime_used: 0,
  ai_writing_limit: 2,
  ai_speaking_limit: 2,
  ai_ask_limit: 5,
  ai_feynman_limit: 2,
  ai_writing_remaining: 2,
  ai_speaking_remaining: 2,
  ai_ask_remaining: 5,
  ai_feynman_remaining: 2,
};

const PLAN_RANK: Record<PlanTier, number> = { free: 0, pro: 1, max: 2 };

function toPlanTier(value: unknown): PlanTier | null {
  return value === "free" || value === "pro" || value === "max" ? value : null;
}

/** An unknown requirement counts as Max, so a bad value never opens paid content. */
export function canAccessPlan(tier: PlanTier, requiredPlan: string): boolean {
  return PLAN_RANK[tier] >= PLAN_RANK[toPlanTier(requiredPlan) ?? "max"];
}

export function accessRequiredCode(requiredPlan: string): "PRO_ACCESS_REQUIRED" | "MAX_ACCESS_REQUIRED" {
  return requiredPlan === "pro" ? "PRO_ACCESS_REQUIRED" : "MAX_ACCESS_REQUIRED";
}

export function isAccessRequiredError(error: string): boolean {
  return error === "PRO_ACCESS_REQUIRED" || error === "MAX_ACCESS_REQUIRED";
}

export function isUnlimited(quota: number): boolean {
  return quota >= UNLIMITED_QUOTA;
}

/** "12 / 15", or "Unlimited" on Max. */
export function formatQuota(remaining: number, limit: number): string {
  return isUnlimited(limit) ? "Unlimited" : `${remaining} / ${limit}`;
}

export function normalizeAccessStatus(raw: unknown): StudentAccessStatus {
  if (!raw || typeof raw !== "object") return DEFAULT_FREE_ACCESS;
  const obj = raw as Record<string, unknown>;
  const source: StudentAccessSource =
    obj.access_source === "b2c_pro" || obj.access_source === "b2b_class"
      ? obj.access_source
      : "free";
  const tier = toPlanTier(obj.tier) ?? "free";
  return {
    tier,
    has_full_access: tier !== "free",
    access_source: source,
    plan_name: typeof obj.plan_name === "string" ? obj.plan_name : "free",
    b2b_class_name: typeof obj.b2b_class_name === "string" ? obj.b2b_class_name : null,
    expires_at: typeof obj.expires_at === "string" ? obj.expires_at : null,
    has_paid_subscription: obj.has_paid_subscription === true,
    ai_writing_used_today: Number(obj.ai_writing_used_today ?? 0),
    ai_speaking_used_today: Number(obj.ai_speaking_used_today ?? 0),
    ai_ask_used_today: Number(obj.ai_ask_used_today ?? 0),
    ai_feynman_used_today: Number(obj.ai_feynman_used_today ?? 0),
    ai_total_lifetime_used: Number(obj.ai_total_lifetime_used ?? 0),
    ai_writing_limit: Number(obj.ai_writing_limit ?? 2),
    ai_speaking_limit: Number(obj.ai_speaking_limit ?? 2),
    ai_ask_limit: Number(obj.ai_ask_limit ?? 5),
    ai_feynman_limit: Number(obj.ai_feynman_limit ?? 2),
    ai_writing_remaining: Number(obj.ai_writing_remaining ?? 0),
    ai_speaking_remaining: Number(obj.ai_speaking_remaining ?? 0),
    ai_ask_remaining: Number(obj.ai_ask_remaining ?? 0),
    ai_feynman_remaining: Number(obj.ai_feynman_remaining ?? 0),
  };
}
