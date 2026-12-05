export const colors = {
  background: '#F1EDFB',
  primary: '#5B3DF5',
  gradientEnd: '#3F7BFF',
  lime: '#B8F34B',
  limeSoft: '#E6FBB8',
  navy: '#1B1B3A',
  textSecondary: '#6B5FA5',
  gray: '#9A94B8',
  white: '#FFFFFF',
  lavender: '#EEEAFB',
  translucentWhite: 'rgba(255,255,255,0.22)',
} as const;

export const radii = {
  card: 24,
  cardLarge: 28,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

/** Apple HIG minimum touch target (G5). */
export const minTouchTarget = 44;

export const typography = {
  display: { fontSize: 30, fontWeight: '800' },
  title: { fontSize: 28, fontWeight: '800' },
  cardTitle: { fontSize: 26, fontWeight: '800' },
  heading: { fontSize: 17, fontWeight: '800' },
  body: { fontSize: 16, fontWeight: '500' },
  bodyStrong: { fontSize: 16, fontWeight: '700' },
  caption: { fontSize: 13, fontWeight: '500' },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase' },
  clock: { fontSize: 44, fontWeight: '800' },
} as const;

export const shadows = {
  floating: {
    shadowColor: colors.navy,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  soft: {
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
} as const;

/** Space kept free at the bottom of scrolling screens so content clears the floating tab bar. */
export const tabBarClearance = 120;
