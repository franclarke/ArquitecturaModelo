export const Colors = {
  light: {
    primary: '#007bff',
    secondary: '#6c757d',
    accent: '#28a745',
    background: '#f8f9fa',
    surface: '#ffffff',
    text: '#212529',
    textSecondary: '#6c757d',
    border: '#dee2e6',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8',
    success: '#28a745',
  },
  dark: {
    primary: '#66b3ff',
    secondary: '#adb5bd',
    accent: '#28a745', // Consider a dark mode accent color
    background: '#212529',
    surface: '#343a40',
    text: '#f8f9fa',
    textSecondary: '#adb5bd',
    border: '#495057',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8',
    success: '#28a745',
  },
};

export const Spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 999, // For fully rounded elements like pills or circles
};

export const Typography = {
  fontFamily: {
    base: 'Inter_400Regular', // Will be loaded later
    bold: 'Inter_700Bold',
    mono: 'SpaceMono-Regular',
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  fontWeight: {
    light: '300' as '300',
    normal: '400' as '400',
    bold: '700' as '700',
  },
  lineHeight: {
    sm: 16,
    md: 24,
    lg: 32,
  },
};
