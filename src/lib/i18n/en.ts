import { authEn } from "./messages/auth.en";
import { portalEn } from "./messages/portal.en";
import { profileEn } from "./messages/profile.en";

/**
 * English UI dictionary — the source of truth for keys.
 * Only platform chrome lives here. SAT questions, passages and official
 * College Board domain names always stay in English and never go through i18n.
 * `{name}` placeholders are filled with `format()` from "@/lib/i18n".
 */
export const en = {
  meta: {
    description:
      "Institutional-grade Digital SAT® and IELTS Academic test preparation, live classroom workspaces, and AI evaluation.",
  },
  localeToggle: {
    label: "Language",
    changed: "Language set to English",
  },
  home: {
    eyebrow: "Digital practice for the SAT® exam",
    title: "Climb to your target score, one module at a time.",
    lead: "Timed practice that feels like test day, a mistake bank that remembers for you, and classes where tutors see exactly what to teach next.",
    pillars: {
      students: {
        title: "For students",
        body: "Adaptive mock tests scored from 400 to 1600, a question bank sorted by domain, and your own vocabulary list.",
      },
      teachers: {
        title: "For tutors and learning centers",
        body: "Classes with join codes, homework built in minutes, and the five questions your class missed most.",
      },
      live: {
        title: "Live battles",
        body: "Put a quiz on the board; students answer from their phones with a 6-digit PIN.",
      },
    },
    status: "Sign-up opens soon.",
  },
  loading: {
    label: "Loading…",
  },
  error: {
    title: "Something went wrong",
    body: "This page didn’t load. Try again; if it keeps happening, come back in a few minutes.",
    retry: "Try again",
    home: "Go to the home page",
    reference: "Reference: {digest}",
  },
  notFound: {
    title: "This page doesn’t exist",
    body: "The link may be old or mistyped.",
    home: "Go to the home page",
  },
  footer: {
    copyright: "© {year} {brand}",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  auth: authEn,
  portal: portalEn,
  profile: profileEn,
};

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

/** Shape every language must match key-for-key. */
export type Dictionary = Widen<typeof en>;
