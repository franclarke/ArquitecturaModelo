import * as Haptics from 'expo-haptics';
import React from 'react';
import { GestureResponderEvent, Pressable, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Text } from './Text'; // Import the new Text component

interface ButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
}

export function Button({ title, onPress, variant = 'primary', disabled = false }: ButtonProps) {
  const { colors, spacing, radius, typography } = useTheme();

  const handlePress = (event: GestureResponderEvent) => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(event);
  };

  const getButtonStyles = () => {
    const baseStyles: ViewStyle = {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      opacity: disabled ? 0.6 : 1,
    };

    switch (variant) {
      case 'primary':
        return {
          ...baseStyles,
          backgroundColor: colors.primary,
        };
      case 'secondary':
        return {
          ...baseStyles,
          backgroundColor: colors.secondary,
        };
      case 'outline':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.primary,
        };
      default:
        return baseStyles;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'primary':
        return { color: colors.textSecondary }; // Assuming text on primary button should be light
      case 'secondary':
        return { color: colors.text };
      case 'outline':
        return { color: colors.primary };
      default:
        return { color: colors.text };
    }
  };

  return (
    <Pressable style={getButtonStyles()} onPress={handlePress} disabled={disabled}>
      <Text style={getTextStyle()} weight="bold" variant="md">{title}</Text>
    </Pressable>
  );
}
