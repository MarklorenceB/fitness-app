import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, radius } from '../theme';

interface ProfileInfoCardProps {
  label: string;
  value: string;
  unit: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}

export default function ProfileInfoCard({
  label,
  value,
  unit,
  icon,
}: ProfileInfoCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>
      <View style={styles.iconBg}>
        <MaterialIcons name={icon} size={64} color={colors.onSurface} />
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
    height: 128,
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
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
    ...typography.statLg,
    color: colors.onSurface,
  },
  unit: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  iconBg: {
    position: 'absolute',
    right: -16,
    bottom: -16,
    opacity: 0.1,
  },
});
