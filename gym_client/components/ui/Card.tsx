import React from 'react';
import {
  StyleSheet,
  View,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';

import { Theme } from '@/constants/Colors';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  size?: 'small' | 'medium' | 'large';
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
}

export default function Card({
  children,
  variant = 'default',
  size = 'medium',
  onPress,
  disabled = false,
  style,
  contentStyle,
}: CardProps) {
  const isPressable = !!onPress && !disabled;
  
  const cardStyles = [
    styles.base,
    styles[variant],
    styles[size],
    disabled && styles.disabled,
    style,
  ];

  const contentStyles = [
    styles.content,
    styles[`${size}Content`],
    contentStyle,
  ];

  if (isPressable) {
    return (
      <TouchableOpacity
        style={cardStyles}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
      >
        <View style={contentStyles}>
          {children}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyles}>
      <View style={contentStyles}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Theme.borderRadius.lg,
    backgroundColor: Theme.colors.background.secondary,
  },
  
  // Variants
  default: {
    backgroundColor: Theme.colors.background.secondary,
  },
  
  elevated: {
    backgroundColor: Theme.colors.background.secondary,
    ...Theme.shadows.lg,
  },
  
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Theme.colors.border.light,
  },
  
  filled: {
    backgroundColor: Theme.colors.background.primary,
  },
  
  // Sizes
  small: {},
  medium: {},
  large: {},
  
  // Content
  content: {
    width: '100%',
  },
  
  smallContent: {
    padding: Theme.spacing.md,
  },
  
  mediumContent: {
    padding: Theme.spacing.lg,
  },
  
  largeContent: {
    padding: Theme.spacing.xl,
  },
  
  // States
  disabled: {
    opacity: 0.6,
  },
});
