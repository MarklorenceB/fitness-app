import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, radius } from '../theme';

interface StepSummaryCardProps {
  label: string;
  value: string;
  unit: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  iconColor?: string;
  valueColor?: string;
}

export default function StepSummaryCard({
  label,
  value,
  unit,
  icon,
  iconColor = colors.secondary,
  valueColor = colors.onSurface,
}: StepSummaryCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconRow}>
        <MaterialIcons name={icon} size={16} color={iconColor} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    padding: 24,
    flex: 1,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  label: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  value: {
    ...typography.statSm,
    color: colors.onSurface,
  },
  unit: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});
