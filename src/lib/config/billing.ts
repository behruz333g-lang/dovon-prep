/** Public support contact. Override with NEXT_PUBLIC_SUPPORT_TELEGRAM. */
const supportTelegram = process.env.NEXT_PUBLIC_SUPPORT_TELEGRAM?.trim() || "@orbis_support";

export const BILLING_CONFIG = {
  supportTelegram,
  supportTelegramUrl: `https://t.me/${supportTelegram.replace(/^@/, "")}`,
} as const;

export function buildSupportUrl(planLabel: string): string {
  const text = `Hello! I would like to activate Orbis ${planLabel}.`;
  return `${BILLING_CONFIG.supportTelegramUrl}?text=${encodeURIComponent(text)}`;
}
