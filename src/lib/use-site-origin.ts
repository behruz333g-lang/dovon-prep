"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** "https://…" of this site. Empty in the server HTML, filled in right after the page loads. */
export function useSiteOrigin(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => "",
  );
}
