import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, radius, shadows } from '../theme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  variant?: 'primary' | 'glass' | 'dark';
}

export default function PrimaryButton({
  title,
  onPress,
  style,
  variant = 'primary',
}: PrimaryButtonProps) {
  if (variant === 'primary') {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={style}>
        <LinearGradient
          colors={[colors.primary, colors.primaryContainer]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.button, shadows.neonShadow]}
        >
          <Text style={styles.primaryText}>{title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'dark') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.button, styles.darkButton, style]}
      >
        <Text style={styles.darkText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.button, styles.glassButton, style]}
    >
      <Text style={styles.glassText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.full,
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    ...typography.labelLg,
    color: colors.onPrimary,
    fontWeight: '900',
    letterSpacing: 2,
  },
  glassButton: {
    backgroundColor: 'rgba(38, 45, 51, 0.8)',
  },
  glassText: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  darkButton: {
    backgroundColor: colors.onPrimaryContainer,
  },
  darkText: {
    ...typography.labelLg,
    color: colors.primary,
    fontWeight: '900',
    letterSpacing: 2,
  },
});
