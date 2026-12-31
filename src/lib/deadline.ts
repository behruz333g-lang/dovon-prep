import { daysBetween } from "@/lib/format-date";

/** Last moment of a `<input type="date">` day (YYYY-MM-DD) in the user's time zone, as ISO. */
export function endOfLocalDayIso(date: string): string {
  return new Date(`${date}T23:59:59`).toISOString();
}

/** Whole platform days until the deadline; negative once it has passed. */
export function daysUntilDeadline(deadline: string, now = new Date()): number {
  return new Date(deadline).getTime() < now.getTime() ? -1 : daysBetween(now, deadline);
}
