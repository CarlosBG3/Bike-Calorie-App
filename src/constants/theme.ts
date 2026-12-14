/**
 * Bike Calorie Tracker palette.
 *
 * The app uses two brand colors only: green for progress and red for anything
 * that needs attention (calories left to burn, missed goals, etc.).
 * Every screen pulls its colors from here so the look stays consistent.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#10231A',
    background: '#F4F9F5',
    backgroundElement: '#E4F1E7',
    backgroundSelected: '#CFE7D5',
    textSecondary: '#4A6353',
    primary: '#1E7A3C',
    primaryTint: '#D6EDDC',
    onPrimary: '#FFFFFF',
    danger: '#C0392B',
    dangerTint: '#FADBD8',
    border: '#C6DDCB',
  },
  dark: {
    text: '#E8F3EA',
    background: '#0C1410',
    backgroundElement: '#16211B',
    backgroundSelected: '#203025',
    textSecondary: '#9DB4A5',
    primary: '#5ECB86',
    primaryTint: '#17301F',
    onPrimary: '#08120C',
    danger: '#F07A6E',
    dangerTint: '#33191A',
    border: '#2C3B31',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
