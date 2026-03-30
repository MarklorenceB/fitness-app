import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  accent?: boolean;
}

export default function GlassCard({ children, style, accent = false }: GlassCardProps) {
  return (
    <View
      style={[
        styles.card,
        accent && styles.accent,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 24,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 40,
    elevation: 8,
  },
  accent: {
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
});
