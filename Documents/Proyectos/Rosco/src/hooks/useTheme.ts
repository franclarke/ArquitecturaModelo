import { Appearance, useColorScheme as useNativeColorScheme } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/tokens';

export function useTheme() {
  const colorScheme = useNativeColorScheme();
  const isDark = colorScheme === 'dark';

  const theme = {
    colors: isDark ? Colors.dark : Colors.light,
    spacing: Spacing,
    radius: Radius,
    typography: Typography,
    isDark,
  };

  return theme;
}

// This is a temporary fix for the existing useColorScheme.ts
// We will refactor the existing useColorScheme.ts to use Appearance directly.
export function useColorScheme() {
  return Appearance.getColorScheme() ?? 'light';
}
