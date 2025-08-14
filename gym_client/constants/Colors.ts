/**
 * App color scheme using our friendly, modern theme
 */

import { Theme, DarkTheme } from './Theme';

const tintColorLight = Theme.colors.primary[500];
const tintColorDark = Theme.colors.primary[400];

export const Colors = {
  light: {
    text: Theme.colors.text.primary,
    background: Theme.colors.background.primary,
    tint: tintColorLight,
    icon: Theme.colors.text.secondary,
    tabIconDefault: Theme.colors.text.tertiary,
    tabIconSelected: tintColorLight,
    // Additional theme colors
    primary: Theme.colors.primary,
    secondary: Theme.colors.secondary,
    success: Theme.colors.success,
    warning: Theme.colors.warning,
    error: Theme.colors.error,
    neutral: Theme.colors.neutral,
    border: Theme.colors.border,
    shadow: Theme.colors.shadow,
  },
  dark: {
    text: DarkTheme.colors.text.primary,
    background: DarkTheme.colors.background.primary,
    tint: tintColorDark,
    icon: DarkTheme.colors.text.secondary,
    tabIconDefault: DarkTheme.colors.text.tertiary,
    tabIconSelected: tintColorDark,
    // Additional theme colors
    primary: DarkTheme.colors.primary,
    secondary: DarkTheme.colors.secondary,
    success: DarkTheme.colors.success,
    warning: DarkTheme.colors.warning,
    error: DarkTheme.colors.error,
    neutral: DarkTheme.colors.neutral,
    border: DarkTheme.colors.border,
    shadow: DarkTheme.colors.shadow,
  },
};

// Export the full theme for use throughout the app
export { Theme, DarkTheme };
