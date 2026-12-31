/**
 * How many ms this device's clock is ahead of the server's (negative when behind).
 * Exam deadlines are server times, so a wrong device clock would end a module early or late.
 */
export async function measureClockSkew(): Promise<number> {
  try {
    const sent = Date.now();
    const res = await fetch("/icon", {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    const server = Date.parse(res.headers.get("date") ?? "");
    if (Number.isNaN(server)) return 0;
    const skew = (sent + Date.now()) / 2 - server;
    // The header has one-second precision: ignore small differences.
    return Math.abs(skew) < 5000 ? 0 : skew;
  } catch {
    return 0;
  }
}
