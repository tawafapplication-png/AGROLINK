"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

/**
 * Tiny client store for the admin's in-flight navigation.
 * `start(href)` is called the moment a link is clicked (before the server answers),
 * `done()` once the URL has actually changed. Nav indicators read the pending path so
 * they move on click instead of waiting for the new page, and the progress bar
 * uses the same signal.
 */
type State = { pending: string | null; id: number };

let state: State = { pending: null, id: 0 };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const navStore = {
  start(href: string) {
    state = { pending: href, id: state.id + 1 };
    emit();
  },
  done() {
    if (state.pending === null) return;
    state = { pending: null, id: state.id };
    emit();
  },
  get: () => state,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

const SERVER_STATE: State = { pending: null, id: 0 };

export function useNavState() {
  return useSyncExternalStore(navStore.subscribe, navStore.get, () => SERVER_STATE);
}

/** The path the admin is on, or is heading to while a navigation is in flight. */
export function useNavPath() {
  const pathname = usePathname();
  const { pending } = useNavState();
  return pending ? pending.split(/[?#]/)[0] : pathname;
}
