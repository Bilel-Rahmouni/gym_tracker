import { useColorScheme as useSystemColorScheme } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

export const useAppColorScheme = () => {
  const systemColorScheme = useSystemColorScheme();
  const { themeMode, isDark } = useTheme();

  // Return the effective color scheme based on theme mode
  if (themeMode === 'system') {
    return systemColorScheme;
  }

  return isDark ? 'dark' : 'light';
}; 