import { useSyncExternalStore } from "react";

// One list per query, created on first use, not at import time, where there
// may be no window
const mediaQueries = new Map<string, MediaQueryList>();
const getMediaQuery = (query: string) => {
  let mediaQuery = mediaQueries.get(query);
  if (!mediaQuery) {
    mediaQuery = window.matchMedia(query);
    mediaQueries.set(query, mediaQuery);
  }
  return mediaQuery;
};

/** Whether the media query matches, updated when it changes */
export const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      const mediaQuery = getMediaQuery(query);
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    },
    () => getMediaQuery(query).matches,
  );
