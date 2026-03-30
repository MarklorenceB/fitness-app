import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, radius } from '../theme';

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  iconColor?: string;
}

export default function StatCard({
  label,
  value,
  unit,
  icon,
  iconColor = colors.secondary,
}: StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialIcons name={icon} size={18} color={iconColor} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        {unit && <Text style={styles.unit}>{unit}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 24,
    flex: 1,
  },
  header: {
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
    ...typography.statMd,
    color: colors.onSurface,
  },
  unit: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
