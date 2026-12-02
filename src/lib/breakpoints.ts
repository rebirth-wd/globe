// Mirrors --breakpoint-* in src/styles/theme.css so scripts and styles switch at the same widths.
export const breakpoints = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1280,
  xl: 1440,
  '2xl': 1920,
} as const;

export type Breakpoint = keyof typeof breakpoints;

export const minWidth = (name: Breakpoint): string => `(min-width: ${breakpoints[name]}px)`;
export const maxWidth = (name: Breakpoint): string => `(max-width: ${breakpoints[name] - 1}px)`;
