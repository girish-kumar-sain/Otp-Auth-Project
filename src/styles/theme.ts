/**
 * theme.ts
 * ─────────────────────────────────────────────────────────────────
 * Single source of truth for every colour, spacing, radius, shadow
 * and typography value used in the app.
 *
 * This is the CSS "design system" equivalent — instead of CSS custom
 * properties or Tailwind config, we export plain JS constants that
 * every StyleSheet in the app imports from here.
 *
 * Palette: white background + contrasting shades of blue.
 */

// ─── Colours ──────────────────────────────────────────────────────────────────
export const Colors = {
  // --- Blues (primary palette) ---
  blue950: '#172554',
  blue900: '#1e3a8a',
  blue800: '#1e40af',
  blue700: '#1d4ed8',
  blue600: '#2563eb',   // main CTA / button
  blue500: '#3b82f6',   // body text accent
  blue400: '#60a5fa',   // muted text
  blue300: '#93c5fd',   // placeholder
  blue200: '#bfdbfe',   // border
  blue100: '#dbeafe',   // light border / dot inactive
  blue50:  '#eff6ff',   // page background tint / card surface

  // --- Sky (secondary accent) ---
  sky600:  '#0284c7',
  sky500:  '#0ea5e9',
  sky100:  '#e0f2fe',

  // --- Neutrals ---
  white:   '#ffffff',
  slate50: '#f8fafc',
  slate200:'#e2e8f0',
  slate400:'#94a3b8',
  slate500:'#64748b',

  // --- Semantic ---
  success:      '#059669',  // emerald-600
  successLight: '#d1fae5',  // emerald-100
  successBorder:'#6ee7b7',  // emerald-300

  error:        '#dc2626',  // red-600
  errorLight:   '#fef2f2',  // red-50
  errorBorder:  '#fca5a5',  // red-300

  warning:      '#d97706',  // amber-600
  warningLight: '#fffbeb',  // amber-50
  warningBorder:'#fde68a',  // amber-200

  info:         '#2563eb',
  infoLight:    '#eff6ff',
  infoBorder:   '#dbeafe',
};

// ─── Typography ───────────────────────────────────────────────────────────────
export const Font = {
  // sizes
  xs:   11,
  sm:   13,
  base: 15,
  md:   16,
  lg:   18,
  xl:   20,
  '2xl':24,
  '3xl':28,
  '4xl':34,
  hero: 64,

  // weights (React Native uses string literals)
  regular:   '400' as const,
  medium:    '500' as const,
  semibold:  '600' as const,
  bold:      '700' as const,
  extrabold: '800' as const,

  // line heights
  tight:  1.2,
  normal: 1.5,
  loose:  1.75,
};

// ─── Spacing ──────────────────────────────────────────────────────────────────
export const Space = {
  1:  4,
  2:  8,
  3:  12,
  4:  16,
  5:  20,
  6:  24,
  7:  28,
  8:  32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
};

// ─── Border radius ────────────────────────────────────────────────────────────
export const Radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  '2xl':24,
  '3xl':28,
  full: 999,
};

// ─── Shadows ──────────────────────────────────────────────────────────────────
export const Shadow = {
  sm: {
    shadowColor:   Colors.blue600,
    shadowOffset:  { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius:  8,
    elevation:     3,
  },
  md: {
    shadowColor:   Colors.blue600,
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius:  16,
    elevation:     6,
  },
  lg: {
    shadowColor:   Colors.blue700,
    shadowOffset:  { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius:  20,
    elevation:     10,
  },
  blue: {
    shadowColor:   Colors.blue600,
    shadowOffset:  { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius:  20,
    elevation:     12,
  },
};
