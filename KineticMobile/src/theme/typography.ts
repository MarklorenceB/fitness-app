import { TextStyle, Platform } from 'react-native';

// Epilogue for headlines, fallback to system bold
const headlineFamily = Platform.select({
  ios: 'System',
  android: 'sans-serif-black',
  default: 'System',
});

// Manrope for body, fallback to system
const bodyFamily = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

export const typography = {
  // Display sizes — large hero stats
  displayLg: {
    fontFamily: headlineFamily,
    fontSize: 56,
    fontWeight: '900' as TextStyle['fontWeight'],
    letterSpacing: -2,
    lineHeight: 56,
  },
  displayMd: {
    fontFamily: headlineFamily,
    fontSize: 44,
    fontWeight: '900' as TextStyle['fontWeight'],
    letterSpacing: -1.5,
    lineHeight: 44,
  },
  displaySm: {
    fontFamily: headlineFamily,
    fontSize: 36,
    fontWeight: '900' as TextStyle['fontWeight'],
    letterSpacing: -1,
    lineHeight: 40,
  },

  // Headlines
  headlineLg: {
    fontFamily: headlineFamily,
    fontSize: 28,
    fontWeight: '800' as TextStyle['fontWeight'],
    letterSpacing: -0.5,
  },
  headlineMd: {
    fontFamily: headlineFamily,
    fontSize: 24,
    fontWeight: '800' as TextStyle['fontWeight'],
    letterSpacing: -0.3,
  },
  headlineSm: {
    fontFamily: headlineFamily,
    fontSize: 20,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: -0.2,
  },

  // Title
  titleLg: {
    fontFamily: bodyFamily,
    fontSize: 18,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
  titleMd: {
    fontFamily: bodyFamily,
    fontSize: 16,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0.1,
  },

  // Body
  bodyLg: {
    fontFamily: bodyFamily,
    fontSize: 16,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 24,
  },
  bodyMd: {
    fontFamily: bodyFamily,
    fontSize: 14,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 20,
  },
  bodySm: {
    fontFamily: bodyFamily,
    fontSize: 12,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 16,
  },

  // Labels — uppercase tracking
  labelLg: {
    fontFamily: bodyFamily,
    fontSize: 14,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 1,
    textTransform: 'uppercase' as TextStyle['textTransform'],
  },
  labelMd: {
    fontFamily: bodyFamily,
    fontSize: 12,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 1.5,
    textTransform: 'uppercase' as TextStyle['textTransform'],
  },
  labelSm: {
    fontFamily: bodyFamily,
    fontSize: 10,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 2,
    textTransform: 'uppercase' as TextStyle['textTransform'],
  },

  // Stat numbers
  statHero: {
    fontFamily: headlineFamily,
    fontSize: 64,
    fontWeight: '900' as TextStyle['fontWeight'],
    letterSpacing: -3,
    lineHeight: 64,
  },
  statLg: {
    fontFamily: headlineFamily,
    fontSize: 40,
    fontWeight: '900' as TextStyle['fontWeight'],
    letterSpacing: -1.5,
  },
  statMd: {
    fontFamily: headlineFamily,
    fontSize: 28,
    fontWeight: '800' as TextStyle['fontWeight'],
    letterSpacing: -1,
  },
  statSm: {
    fontFamily: headlineFamily,
    fontSize: 20,
    fontWeight: '800' as TextStyle['fontWeight'],
    letterSpacing: -0.5,
  },
};
