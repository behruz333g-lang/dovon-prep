// One fixed locale and time zone, so the server and every browser print the same text.
// The platform's day (streaks, study plan, contests) also follows Tashkent time.
const ZONE = "Asia/Tashkent";
const DATE = new Intl.DateTimeFormat("en-US", {
  timeZone: ZONE,
  month: "short",
  day: "numeric",
  year: "numeric",
});
const SHORT = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, month: "short", day: "numeric" });
const TIME = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, hour: "numeric", minute: "2-digit" });

const DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

type DateInput = string | number | Date;

function print(format: Intl.DateTimeFormat, value: DateInput): string {
  const date = new Date(value);
  // Newer engines put a narrow no-break space before AM/PM, older ones a normal space.
  return Number.isNaN(date.getTime()) ? "—" : format.format(date).replace(/\u202f/g, " ");
}

/** "Dec 31, 2026" */
export const formatDate = (value: DateInput): string => print(DATE, value);
/** "Dec 31" */
export const formatShortDate = (value: DateInput): string => print(SHORT, value);
/** "7:05 PM" */
export const formatTime = (value: DateInput): string => print(TIME, value);
/** "Dec 31, 2026, 7:05 PM" */
export const formatDateTime = (value: DateInput): string => `${formatDate(value)}, ${formatTime(value)}`;

/** The platform day as "2026-12-31". */
export const dayKey = (value: DateInput = Date.now()): string => print(DAY, value);
/** Whole platform days from `from` to `to`; negative when `to` is earlier. */
export function daysBetween(from: DateInput, to: DateInput): number {
  return Math.round((Date.parse(dayKey(to)) - Date.parse(dayKey(from))) / 86_400_000);
}
