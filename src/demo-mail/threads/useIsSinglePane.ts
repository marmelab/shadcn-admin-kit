import { useMediaQuery } from "./useMediaQuery";

/**
 * Below the Tailwind lg breakpoint, the list and the open thread take the
 * whole width one at a time: next to the expanded sidebar, a tablet or a phone
 * in landscape has no room for both. In rem, like lg, so that both switch
 * together whatever the browser font size.
 */
export const useIsSinglePane = () => useMediaQuery("(width < 64rem)");
