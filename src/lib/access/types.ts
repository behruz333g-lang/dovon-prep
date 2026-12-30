export type StudentAccessSource = "b2c_pro" | "b2b_class" | "free";

export interface StudentAccessStatus {
  has_full_access: boolean;
  access_source: StudentAccessSource;
  plan_name: string;
  b2b_class_name: string | null;
  expires_at: string | null;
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
  has_full_access: false,
  access_source: "free",
  plan_name: "free",
  b2b_class_name: null,
  expires_at: null,
  ai_writing_used_today: 0,
  ai_speaking_used_today: 0,
  ai_ask_used_today: 0,
  ai_feynman_used_today: 0,
  ai_total_lifetime_used: 0,
  ai_writing_limit: 2,
  ai_speaking_limit: 2,
  ai_ask_limit: 5,
  ai_feynman_limit: 3,
  ai_writing_remaining: 2,
  ai_speaking_remaining: 2,
  ai_ask_remaining: 5,
  ai_feynman_remaining: 3,
};

export function normalizeAccessStatus(raw: unknown): StudentAccessStatus {
  if (!raw || typeof raw !== "object") return DEFAULT_FREE_ACCESS;
  const obj = raw as Record<string, unknown>;
  const source: StudentAccessSource =
    obj.access_source === "b2c_pro" || obj.access_source === "b2b_class"
      ? obj.access_source
      : "free";
  return {
    has_full_access: Boolean(obj.has_full_access),
    access_source: source,
    plan_name: typeof obj.plan_name === "string" ? obj.plan_name : "free",
    b2b_class_name: typeof obj.b2b_class_name === "string" ? obj.b2b_class_name : null,
    expires_at: typeof obj.expires_at === "string" ? obj.expires_at : null,
    ai_writing_used_today: Number(obj.ai_writing_used_today ?? 0),
    ai_speaking_used_today: Number(obj.ai_speaking_used_today ?? 0),
    ai_ask_used_today: Number(obj.ai_ask_used_today ?? 0),
    ai_feynman_used_today: Number(obj.ai_feynman_used_today ?? 0),
    ai_total_lifetime_used: Number(obj.ai_total_lifetime_used ?? 0),
    ai_writing_limit: Number(obj.ai_writing_limit ?? 2),
    ai_speaking_limit: Number(obj.ai_speaking_limit ?? 2),
    ai_ask_limit: Number(obj.ai_ask_limit ?? 5),
    ai_feynman_limit: Number(obj.ai_feynman_limit ?? 3),
    ai_writing_remaining: Number(obj.ai_writing_remaining ?? 0),
    ai_speaking_remaining: Number(obj.ai_speaking_remaining ?? 0),
    ai_ask_remaining: Number(obj.ai_ask_remaining ?? 0),
    ai_feynman_remaining: Number(obj.ai_feynman_remaining ?? 0),
  };
}
