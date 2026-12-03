import { useSyncExternalStore } from "react";

/**
 * Below the Tailwind lg breakpoint, the list and the open thread take the
 * whole width one at a time: next to the expanded sidebar, a tablet or a phone
 * in landscape has no room for both. In rem, like lg, so that both switch
 * together whatever the browser font size.
 */
const singlePaneQuery = "(width < 64rem)";

// Created on first use, not at import time, where there may be no window
let mediaQuery: MediaQueryList | undefined;
const getMediaQuery = () => (mediaQuery ??= window.matchMedia(singlePaneQuery));

const subscribe = (onChange: () => void) => {
  getMediaQuery().addEventListener("change", onChange);
  return () => getMediaQuery().removeEventListener("change", onChange);
};

const getSnapshot = () => getMediaQuery().matches;

export const useIsSinglePane = () =>
  useSyncExternalStore(subscribe, getSnapshot);
