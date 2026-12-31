/** Remembers a class invite while a new student signs in and sets up a profile. */
export const INVITE_COOKIE = "orbis_invite";
export const INVITE_MAX_AGE_SEC = 60 * 60 * 24;

export function parseInviteCode(value: string | null | undefined): string | null {
  const code = value?.trim().toUpperCase() ?? "";
  return /^[A-Z0-9]{6}$/.test(code) ? code : null;
}
