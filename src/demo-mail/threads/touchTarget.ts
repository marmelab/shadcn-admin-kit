/**
 * Grows the hit area of a small control to at least 44px on touch screens,
 * the minimum tap target size, without changing its look.
 */
export const touchTarget =
  "relative pointer-coarse:after:absolute pointer-coarse:after:inset-x-[min(0px,calc(50%_-_22px))] pointer-coarse:after:inset-y-[min(0px,calc(50%_-_22px))]";
