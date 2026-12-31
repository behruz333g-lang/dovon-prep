import { z } from "zod";

/** "fullName" -> "Full name" */
function fieldName(path: PropertyKey[] | undefined): string {
  const last = [...(path ?? [])].reverse().find((p) => typeof p === "string");
  if (typeof last !== "string") return "This field";
  const words = last.replace(/([A-Z])/g, " $1").toLowerCase().trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Server actions show the first validation message to the user, so it has to read like English. */
z.config({
  customError: (issue) => {
    const field = fieldName(issue.path);
    if (issue.code === "too_small") {
      if (issue.origin === "string") {
        return Number(issue.minimum) <= 1
          ? `${field} is required.`
          : `${field} must be at least ${issue.minimum} characters.`;
      }
      if (issue.origin === "array") return `${field}: choose at least ${issue.minimum}.`;
      return `${field} must be ${issue.minimum} or more.`;
    }
    if (issue.code === "too_big") {
      if (issue.origin === "string") {
        return `${field} must be ${issue.maximum} characters or fewer.`;
      }
      if (issue.origin === "array") return `${field}: choose ${issue.maximum} or fewer.`;
      return `${field} must be ${issue.maximum} or less.`;
    }
    if (issue.code === "invalid_type" && issue.input === undefined) return `${field} is required.`;
    return `${field} is not valid.`;
  },
});
