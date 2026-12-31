/** Last moment of a `<input type="date">` day (YYYY-MM-DD) in the user's time zone, as ISO. */
export function endOfLocalDayIso(date: string): string {
  return new Date(`${date}T23:59:59`).toISOString();
}

/** Whole calendar days until the deadline in the user's time zone; negative once it has passed. */
export function daysUntilDeadline(deadline: string, now = new Date()): number {
  const due = new Date(deadline);
  if (due.getTime() < now.getTime()) return -1;
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((startOfDay(due) - startOfDay(now)) / 86_400_000);
}
