import React from 'react';
import {
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

import { Theme } from '@/constants/Colors';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  size?: 'thin' | 'medium' | 'thick';
  variant?: 'solid' | 'dashed' | 'dotted';
  color?: string;
  spacing?: 'none' | 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

export default function Divider({
  orientation = 'horizontal',
  size = 'thin',
  variant = 'solid',
  color,
  spacing = 'medium',
  style,
}: DividerProps) {
  const dividerStyles = [
    styles.base,
    styles[orientation],
    styles[size],
    styles[variant],
    { borderColor: color || Theme.colors.border.light },
    styles[`${spacing}Spacing`],
    style,
  ];

  return <View style={dividerStyles} />;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: 'transparent',
  },
  
  // Orientation
  horizontal: {
    width: '100%',
    height: 0,
  },
  
  vertical: {
    width: 0,
    height: '100%',
  },
  
  // Sizes
  thin: {
    borderWidth: 1,
  },
  
  medium: {
    borderWidth: 2,
  },
  
  thick: {
    borderWidth: 3,
  },
  
  // Variants
  solid: {
    borderStyle: 'solid',
  },
  
  dashed: {
    borderStyle: 'dashed',
  },
  
  dotted: {
    borderStyle: 'dotted',
  },
  
  // Spacing
  noneSpacing: {
    marginVertical: 0,
    marginHorizontal: 0,
  },
  
  smallSpacing: {
    marginVertical: Theme.spacing.xs,
    marginHorizontal: Theme.spacing.xs,
  },
  
  mediumSpacing: {
    marginVertical: Theme.spacing.sm,
    marginHorizontal: Theme.spacing.sm,
  },
  
  largeSpacing: {
    marginVertical: Theme.spacing.md,
    marginHorizontal: Theme.spacing.md,
  },
});
