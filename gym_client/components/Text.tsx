import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { Colors, Theme } from '@/constants/Colors';

export interface TextProps extends RNTextProps {
  variant?: 'heading' | 'title' | 'subtitle' | 'body' | 'caption' | 'label' | 'button';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  color?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'error' | 'muted';
  align?: 'left' | 'center' | 'right' | 'justify';
  transform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  decoration?: 'none' | 'underline' | 'line-through';
  spacing?: 'tight' | 'normal' | 'wide';
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  size,
  weight,
  color = 'primary',
  align = 'left',
  transform = 'none',
  decoration = 'none',
  spacing = 'normal',
  style,
  children,
  ...props
}) => {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Get default size based on variant if not specified
  const getDefaultSize = () => {
    switch (variant) {
      case 'heading': return '3xl';
      case 'title': return '2xl';
      case 'subtitle': return 'xl';
      case 'body': return 'base';
      case 'caption': return 'sm';
      case 'label': return 'sm';
      case 'button': return 'base';
      default: return 'base';
    }
  };

  // Get default weight based on variant if not specified
  const getDefaultWeight = () => {
    switch (variant) {
      case 'heading': return 'bold';
      case 'title': return 'semibold';
      case 'subtitle': return 'medium';
      case 'body': return 'normal';
      case 'caption': return 'normal';
      case 'label': return 'medium';
      case 'button': return 'medium';
      default: return 'normal';
    }
  };

  const fontSize = size || getDefaultSize();
  const fontWeight = weight || getDefaultWeight();

  // Get color based on color prop
  const getColor = () => {
    switch (color) {
      case 'primary': return colors.text;
      case 'secondary': return colors.icon;
      case 'tertiary': return colors.tabIconDefault;
      case 'success': return typeof colors.success === 'string' ? colors.success : colors.success[500];
      case 'warning': return typeof colors.warning === 'string' ? colors.warning : colors.warning[500];
      case 'error': return typeof colors.error === 'string' ? colors.error : colors.error[500];
      case 'muted': return colors.tabIconDefault;
      default: return colors.text;
    }
  };

  // Get letter spacing
  const getLetterSpacing = () => {
    switch (spacing) {
      case 'tight': return -0.5;
      case 'normal': return 0;
      case 'wide': return 0.5;
      default: return 0;
    }
  };

  const textStyle = [
    styles.base,
    fontSize === 'base' ? styles.fontSizeBase : styles[fontSize],
    styles[fontWeight],
    {
      color: getColor(),
      textAlign: align,
      textTransform: transform,
      textDecorationLine: decoration,
      letterSpacing: getLetterSpacing(),
    },
    style,
  ];

  return (
    <RNText style={textStyle} {...props}>
      {children}
    </RNText>
  );
};

// Heading component for main titles
export const Heading: React.FC<Omit<TextProps, 'variant'> & { level?: 1 | 2 | 3 | 4 | 5 | 6 }> = ({
  level = 1,
  size,
  ...props
}) => {
  const getSize = () => {
    switch (level) {
      case 1: return '4xl';
      case 2: return '3xl';
      case 3: return '2xl';
      case 4: return 'xl';
      case 5: return 'lg';
      case 6: return 'base';
      default: return '3xl';
    }
  };

  return <Text variant="heading" size={size || getSize()} weight="bold" {...props} />;
};

// Title component for section headers
export const Title: React.FC<Omit<TextProps, 'variant'>> = (props) => {
  return <Text variant="title" {...props} />;
};

// Subtitle component for secondary headers
export const Subtitle: React.FC<Omit<TextProps, 'variant'>> = (props) => {
  return <Text variant="subtitle" {...props} />;
};

// Body text component
export const BodyText: React.FC<Omit<TextProps, 'variant'>> = (props) => {
  return <Text variant="body" {...props} />;
};

// Caption component for small text
export const Caption: React.FC<Omit<TextProps, 'variant'>> = (props) => {
  return <Text variant="caption" {...props} />;
};

// Label component for form labels
export const Label: React.FC<Omit<TextProps, 'variant'>> = (props) => {
  return <Text variant="label" {...props} />;
};

// Button text component
export const ButtonText: React.FC<Omit<TextProps, 'variant'>> = (props) => {
  return <Text variant="button" {...props} />;
};

const styles = StyleSheet.create({
  base: {
    fontFamily: 'SpaceMono',
  },
  // Font sizes
  xs: {
    fontSize: Theme.typography.fontSize.xs,
    lineHeight: Theme.typography.fontSize.xs * 1.5,
  },
  sm: {
    fontSize: Theme.typography.fontSize.sm,
    lineHeight: Theme.typography.fontSize.sm * 1.5,
  },
  fontSizeBase: {
    fontSize: Theme.typography.fontSize.base,
    lineHeight: Theme.typography.fontSize.base * 1.5,
  },
  lg: {
    fontSize: Theme.typography.fontSize.lg,
    lineHeight: Theme.typography.fontSize.lg * 1.5,
  },
  xl: {
    fontSize: Theme.typography.fontSize.xl,
    lineHeight: Theme.typography.fontSize.xl * 1.5,
  },
  '2xl': {
    fontSize: Theme.typography.fontSize['2xl'],
    lineHeight: Theme.typography.fontSize['2xl'] * 1.5,
  },
  '3xl': {
    fontSize: Theme.typography.fontSize['3xl'],
    lineHeight: Theme.typography.fontSize['3xl'] * 1.5,
  },
  '4xl': {
    fontSize: Theme.typography.fontSize['4xl'],
    lineHeight: Theme.typography.fontSize['4xl'] * 1.5,
  },
  // Font weights
  light: {
    fontWeight: '300' as const,
  },
  normal: {
    fontWeight: '400' as const,
  },
  medium: {
    fontWeight: '500' as const,
  },
  semibold: {
    fontWeight: '600' as const,
  },
  bold: {
    fontWeight: '700' as const,
  },
  extrabold: {
    fontWeight: '800' as const,
  },
}); 