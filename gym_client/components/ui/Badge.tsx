import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { Theme } from '@/constants/Colors';

export interface BadgeProps {
  text: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'small' | 'medium' | 'large';
  outlined?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Badge({
  text,
  variant = 'primary',
  size = 'medium',
  outlined = false,
  style,
  textStyle,
}: BadgeProps) {
  const badgeStyles = [
    styles.base,
    styles[variant],
    styles[size],
    outlined && styles.outlined,
    outlined && styles[`${variant}Outlined`],
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    outlined && styles[`${variant}OutlinedText`],
    textStyle,
  ];

  return (
    <View style={badgeStyles}>
      <Text style={textStyles}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.borderRadius.full,
  },
  
  // Variants
  primary: {
    backgroundColor: Theme.colors.primary[500],
  },
  
  secondary: {
    backgroundColor: Theme.colors.secondary[500],
  },
  
  success: {
    backgroundColor: Theme.colors.success[500],
  },
  
  warning: {
    backgroundColor: Theme.colors.warning[500],
  },
  
  error: {
    backgroundColor: Theme.colors.error[500],
  },
  
  info: {
    backgroundColor: Theme.colors.neutral[500],
  },
  
  // Sizes
  small: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    minHeight: 20,
  },
  
  medium: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    minHeight: 24,
  },
  
  large: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    minHeight: 32,
  },
  
  // Outlined variants
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  
  primaryOutlined: {
    borderColor: Theme.colors.primary[500],
  },
  
  secondaryOutlined: {
    borderColor: Theme.colors.secondary[500],
  },
  
  successOutlined: {
    borderColor: Theme.colors.success[500],
  },
  
  warningOutlined: {
    borderColor: Theme.colors.warning[500],
  },
  
  errorOutlined: {
    borderColor: Theme.colors.error[500],
  },
  
  infoOutlined: {
    borderColor: Theme.colors.neutral[500],
  },
  
  // Text styles
  text: {
    fontWeight: Theme.typography.fontWeight.bold,
    textAlign: 'center',
  },
  
  // Variant text colors
  primaryText: {
    color: Theme.colors.text.inverse,
  },
  
  secondaryText: {
    color: Theme.colors.text.inverse,
  },
  
  successText: {
    color: Theme.colors.text.inverse,
  },
  
  warningText: {
    color: Theme.colors.text.inverse,
  },
  
  errorText: {
    color: Theme.colors.text.inverse,
  },
  
  infoText: {
    color: Theme.colors.text.inverse,
  },
  
  // Size text styles
  smallText: {
    fontSize: Theme.typography.fontSize.xs,
  },
  
  mediumText: {
    fontSize: Theme.typography.fontSize.sm,
  },
  
  largeText: {
    fontSize: Theme.typography.fontSize.base,
  },
  
  // Outlined text colors
  primaryOutlinedText: {
    color: Theme.colors.primary[500],
  },
  
  secondaryOutlinedText: {
    color: Theme.colors.secondary[500],
  },
  
  successOutlinedText: {
    color: Theme.colors.success[500],
  },
  
  warningOutlinedText: {
    color: Theme.colors.warning[500],
  },
  
  errorOutlinedText: {
    color: Theme.colors.error[500],
  },
  
  infoOutlinedText: {
    color: Theme.colors.neutral[500],
  },
});
