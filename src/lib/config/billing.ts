/**
 * Public monetization & manual activation contact config.
 * Override any value via Vercel / `.env.local` environment variables without modifying UI code.
 */
export const BILLING_CONFIG = {
  supportTelegram: process.env.NEXT_PUBLIC_SUPPORT_TELEGRAM?.trim() || "@dovon_support",
  supportTelegramUrl: (() => {
    const handle = (process.env.NEXT_PUBLIC_SUPPORT_TELEGRAM?.trim() || "@dovon_support").replace(/^@/, "");
    return `https://t.me/${handle}`;
  })(),
  paymentCardNumber:
    process.env.NEXT_PUBLIC_PAYMENT_CARD_NUMBER?.trim() ||
    process.env.NEXT_PUBLIC_PAYMENT_CARD?.trim() ||
    "8600 •••• •••• 0000 (Uzcard / Humo)",
  paymentCardHolder:
    process.env.NEXT_PUBLIC_PAYMENT_CARD_HOLDER?.trim() ||
    process.env.NEXT_PUBLIC_PAYMENT_HOLDER?.trim() ||
    "Dovon Prep Education",
  paymentInstructions:
    process.env.NEXT_PUBLIC_PAYMENT_INSTRUCTIONS?.trim() ||
    "Send your receipt screenshot to our support Telegram after transfer. Paid seats are activated within 15 minutes.",
} as const;

export function buildTelegramReceiptUrl(params: {
  planLabel: string;
  amountUzs: string;
  telegramHandle?: string;
}): string {
  const base = BILLING_CONFIG.supportTelegramUrl;
  const userPart = params.telegramHandle?.trim() ? ` (${params.telegramHandle.trim()})` : "";
  const text = `Assalomu alaykum! Dovon Prep ${params.planLabel} (${params.amountUzs}) uchun to'lov chekini yuboryapman.${userPart}`;
  return `${base}?text=${encodeURIComponent(text)}`;
}
