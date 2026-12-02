import { useSyncExternalStore } from "react";

/**
 * Below this width, the list and the open thread take the whole width one at
 * a time: next to the expanded sidebar, a tablet or a phone in landscape has
 * no room for both.
 */
const singlePaneQuery = "(max-width: 1023px)";

const subscribe = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(singlePaneQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(singlePaneQuery).matches;

export const useIsSinglePane = () =>
  useSyncExternalStore(subscribe, getSnapshot);
