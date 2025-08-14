import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import { Theme } from '@/constants/Colors';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
  fullWidth = false,
}: ButtonProps) {
  const buttonStyles = [
    styles.base,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  const iconSize = size === 'small' ? 14 : size === 'medium' ? 16 : 18;

  const renderIcon = () => {
    if (!icon || loading) return null;
    
    const iconColor = variant === 'outline' || variant === 'ghost' 
      ? Theme.colors.primary[500] 
      : Theme.colors.text.inverse;

    return (
      <FontAwesome 
        name={icon as any} 
        size={iconSize} 
        color={iconColor} 
        style={iconPosition === 'right' ? styles.iconRight : styles.iconLeft}
      />
    );
  };

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'outline' || variant === 'ghost' 
            ? Theme.colors.primary[500] 
            : Theme.colors.text.inverse
          } 
        />
      ) : (
        <>
          {iconPosition === 'left' && renderIcon()}
          <Text style={textStyles}>{title}</Text>
          {iconPosition === 'right' && renderIcon()}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.borderRadius.md,
    ...Theme.shadows.sm,
  },
  
  // Variants
  primary: {
    backgroundColor: Theme.colors.primary[500],
  },
  secondary: {
    backgroundColor: Theme.colors.secondary[500],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Theme.colors.primary[500],
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: Theme.colors.error[500],
  },
  
  // Sizes
  small: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    minHeight: 36,
  },
  medium: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    minHeight: 48,
  },
  large: {
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.lg,
    minHeight: 56,
  },
  
  // States
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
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
  outlineText: {
    color: Theme.colors.primary[500],
  },
  ghostText: {
    color: Theme.colors.primary[500],
  },
  dangerText: {
    color: Theme.colors.text.inverse,
  },
  
  // Size text styles
  smallText: {
    fontSize: Theme.typography.fontSize.sm,
  },
  mediumText: {
    fontSize: Theme.typography.fontSize.base,
  },
  largeText: {
    fontSize: Theme.typography.fontSize.lg,
  },
  
  // Disabled text
  disabledText: {
    opacity: 0.7,
  },
  
  // Icon positioning
  iconLeft: {
    marginRight: Theme.spacing.xs,
  },
  iconRight: {
    marginLeft: Theme.spacing.xs,
  },
});
