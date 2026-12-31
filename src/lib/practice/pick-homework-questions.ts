function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/**
 * Picks random homework questions. Questions that share a passage (`group`) stay together
 * and in order, and passages the class has not had yet come first.
 */
export function pickHomeworkQuestions(
  pool: { id: string; group: string | null }[],
  count: number,
  alreadyAssigned: ReadonlySet<string>,
): string[] {
  const groups = new Map<string, string[]>();
  for (const q of pool) {
    const key = q.group ?? q.id;
    groups.set(key, [...(groups.get(key) ?? []), q.id]);
  }
  const usedShare = (ids: string[]) => ids.filter((id) => alreadyAssigned.has(id)).length / ids.length;
  return shuffle([...groups.values()])
    .sort((a, b) => usedShare(a) - usedShare(b))
    .flat()
    .slice(0, count);
}

/** The first `limit` items, with the `pinned` ones on top so picked questions stay in view. */
export function pinnedFirst<T extends { id: string }>(
  items: T[],
  pinned: readonly string[],
  limit: number,
): T[] {
  const top = new Set(pinned);
  return [...items.filter((q) => top.has(q.id)), ...items.filter((q) => !top.has(q.id))].slice(
    0,
    limit,
  );
}
