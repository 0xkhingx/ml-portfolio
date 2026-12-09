"use client";

import { useSyncExternalStore } from "react";

let now = 0;

function subscribe(onChange: () => void) {
  const id = setInterval(() => {
    now = Date.now();
    onChange();
  }, 30_000);
  return () => clearInterval(id);
}

/** Current time in ms, refreshed every 30s; null during server render so nothing mismatches on hydrate. */
export function useNow(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => (now ||= Date.now()),
    () => null,
  );
}
