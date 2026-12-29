"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True only after hydration on the client.
 * Used to defer portal rendering (dialogs, full-screen menus) until `document` exists,
 * without calling setState inside an effect.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
