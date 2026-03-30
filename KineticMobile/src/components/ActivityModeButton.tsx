import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, radius } from '../theme';

interface ActivityModeButtonProps {
  label: string;
  active: boolean;
  onPress: () => void;
  disabled?: boolean;
}

export default function ActivityModeButton({
  label,
  active,
  onPress,
  disabled = false,
}: ActivityModeButtonProps) {
  if (active) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.wrapper, disabled && styles.disabled]}
        disabled={disabled}
      >
        <LinearGradient
          colors={[colors.primary, colors.primaryContainer]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.activeText}>{label}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.wrapper, styles.inactive, disabled && styles.disabled]}
      disabled={disabled}
    >
      <Text style={styles.inactiveText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  button: {
    borderRadius: radius.full,
    paddingVertical: 14,
    alignItems: 'center',
  },
  inactive: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.full,
    paddingVertical: 14,
    alignItems: 'center',
  },
  activeText: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onPrimary,
    letterSpacing: 0.5,
  },
  inactiveText: {
    ...typography.bodyMd,
    fontWeight: '700',
    color: colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  disabled: {
    opacity: 0.3,
  },
});
