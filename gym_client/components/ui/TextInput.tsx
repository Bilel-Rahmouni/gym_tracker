import React, { forwardRef } from 'react';
import {
  StyleSheet,
  TextInput as RNTextInput,
  View,
  Text,
  ViewStyle,
  TextStyle,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import { Theme } from '@/constants/Colors';

export interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  variant?: 'default' | 'outlined' | 'filled';
  size?: 'small' | 'medium' | 'large';
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  helperStyle?: TextStyle;
}

const TextInput = forwardRef<RNTextInput, TextInputProps>(({
  label,
  error,
  helper,
  leftIcon,
  rightIcon,
  onRightIconPress,
  variant = 'default',
  size = 'medium',
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  helperStyle,
  ...props
}, ref) => {
  const hasError = !!error;
  const isDisabled = props.editable === false;

  const containerStyles = [
    styles.container,
    styles[variant],
    styles[size],
    hasError && styles.error,
    isDisabled && styles.disabled,
    containerStyle,
  ];

  const inputStyles = [
    styles.input,
    styles[`${variant}Input`],
    styles[`${size}Input`],
    hasError && styles.errorInput,
    isDisabled && styles.disabledInput,
    leftIcon && styles.inputWithLeftIcon,
    rightIcon && styles.inputWithRightIcon,
    inputStyle,
  ];

  const labelStyles = [
    styles.label,
    styles[`${size}Label`],
    hasError && styles.errorLabel,
    labelStyle,
  ];

  const errorStyles = [
    styles.errorText,
    styles[`${size}ErrorText`],
    errorStyle,
  ];

  const helperStyles = [
    styles.helperText,
    styles[`${size}HelperText`],
    helperStyle,
  ];

  const renderLeftIcon = () => {
    if (!leftIcon) return null;
    
    return (
      <View style={styles.leftIconContainer}>
        <FontAwesome 
          name={leftIcon as any} 
          size={getIconSize()} 
          color={hasError ? Theme.colors.error[500] : Theme.colors.text.secondary} 
        />
      </View>
    );
  };

  const renderRightIcon = () => {
    if (!rightIcon) return null;
    
    return (
      <View style={styles.rightIconContainer}>
        <FontAwesome 
          name={rightIcon as any} 
          size={getIconSize()} 
          color={hasError ? Theme.colors.error[500] : Theme.colors.text.secondary} 
        />
      </View>
    );
  };

  const getIconSize = () => {
    switch (size) {
      case 'small': return 14;
      case 'large': return 20;
      default: return 16;
    }
  };

  return (
    <View style={containerStyles}>
      {label && (
        <Text style={labelStyles}>{label}</Text>
      )}
      
      <View style={styles.inputContainer}>
        {renderLeftIcon()}
        
        <RNTextInput
          ref={ref}
          style={inputStyles}
          placeholderTextColor={Theme.colors.text.tertiary}
          {...props}
        />
        
        {renderRightIcon()}
      </View>
      
      {error && (
        <Text style={errorStyles}>{error}</Text>
      )}
      
      {helper && !error && (
        <Text style={helperStyles}>{helper}</Text>
      )}
    </View>
  );
});

TextInput.displayName = 'TextInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: Theme.spacing.md,
  },
  
  // Variants
  default: {},
  outlined: {},
  filled: {},
  
  // Sizes
  small: {},
  medium: {},
  large: {},
  
  // States
  error: {},
  disabled: {
    opacity: 0.6,
  },
  
  // Label styles
  label: {
    fontWeight: Theme.typography.fontWeight.bold,
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.text.primary,
  },
  
  smallLabel: {
    fontSize: Theme.typography.fontSize.sm,
  },
  mediumLabel: {
    fontSize: Theme.typography.fontSize.base,
  },
  largeLabel: {
    fontSize: Theme.typography.fontSize.lg,
  },
  
  errorLabel: {
    color: Theme.colors.error[500],
  },
  
  // Input container
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  
  // Input styles
  input: {
    flex: 1,
    color: Theme.colors.text.primary,
    fontWeight: Theme.typography.fontWeight.normal,
  },
  
  // Variant input styles
  defaultInput: {
    borderWidth: 1,
    borderColor: Theme.colors.border.light,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.background.primary,
  },
  
  outlinedInput: {
    borderWidth: 2,
    borderColor: Theme.colors.border.light,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: 'transparent',
  },
  
  filledInput: {
    borderWidth: 0,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.background.secondary,
  },
  
  // Size input styles
  smallInput: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    fontSize: Theme.typography.fontSize.sm,
    minHeight: 36,
  },
  
  mediumInput: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    fontSize: Theme.typography.fontSize.base,
    minHeight: 48,
  },
  
  largeInput: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    fontSize: Theme.typography.fontSize.lg,
    minHeight: 56,
  },
  
  // Icon positioning
  inputWithLeftIcon: {
    paddingLeft: Theme.spacing.xl + Theme.spacing.sm,
  },
  
  inputWithRightIcon: {
    paddingRight: Theme.spacing.xl + Theme.spacing.sm,
  },
  
  // Icon containers
  leftIconContainer: {
    position: 'absolute',
    left: Theme.spacing.md,
    zIndex: 1,
  },
  
  rightIconContainer: {
    position: 'absolute',
    right: Theme.spacing.md,
    zIndex: 1,
  },
  
  // Error styles
  error: {},
  
  errorInput: {
    borderColor: Theme.colors.error[500],
  },
  
  errorText: {
    color: Theme.colors.error[500],
    fontSize: Theme.typography.fontSize.sm,
    marginTop: Theme.spacing.xs,
  },
  
  smallErrorText: {
    fontSize: Theme.typography.fontSize.xs,
  },
  mediumErrorText: {
    fontSize: Theme.typography.fontSize.sm,
  },
  largeErrorText: {
    fontSize: Theme.typography.fontSize.base,
  },
  
  // Disabled styles
  disabledInput: {
    backgroundColor: Theme.colors.background.tertiary,
    color: Theme.colors.text.tertiary,
  },
  
  // Helper text
  helperText: {
    color: Theme.colors.text.secondary,
    fontSize: Theme.typography.fontSize.sm,
    marginTop: Theme.spacing.xs,
  },
  
  smallHelperText: {
    fontSize: Theme.typography.fontSize.xs,
  },
  mediumHelperText: {
    fontSize: Theme.typography.fontSize.sm,
  },
  largeHelperText: {
    fontSize: Theme.typography.fontSize.base,
  },
});

export default TextInput;
