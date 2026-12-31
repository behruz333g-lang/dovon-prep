/** Unsent homework answers, kept on this device so a reload does not lose them. */
const keyFor = (assignmentId: string) => `orbis-homework-${assignmentId}`;

export function loadHomeworkDraft(assignmentId: string): Record<string, string> {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(keyFor(assignmentId)) ?? "null");
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(
      Object.entries(saved).filter((e): e is [string, string] => typeof e[1] === "string"),
    );
  } catch {
    return {};
  }
}

export function saveHomeworkDraft(assignmentId: string, answers: Record<string, string>) {
  try {
    window.localStorage.setItem(keyFor(assignmentId), JSON.stringify(answers));
  } catch {
    // Private browsing: homework still works, only without surviving a reload.
  }
}

export function clearHomeworkDraft(assignmentId: string) {
  try {
    window.localStorage.removeItem(keyFor(assignmentId));
  } catch {
    // Nothing stored.
  }
}
