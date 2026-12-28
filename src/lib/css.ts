import type { CSSProperties } from "react";

/** Typed helper for inline CSS custom properties, e.g. cssVars({ "--i": 2 }). */
export const cssVars = (vars: Record<string, string | number>): CSSProperties =>
  vars as CSSProperties;
