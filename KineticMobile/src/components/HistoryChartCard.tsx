import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, radius } from '../theme';

interface BarData {
  day: string;
  value: number;
  active?: boolean;
}

interface HistoryChartCardProps {
  title: string;
  subtitle?: string;
  data: BarData[];
  maxValue?: number;
}

export default function HistoryChartCard({
  title,
  subtitle,
  data,
  maxValue,
}: HistoryChartCardProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value));

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.chartContainer}>
        {data.map((bar, i) => {
          const heightPercent = max > 0 ? (bar.value / max) * 100 : 0;
          const isActive = bar.active;
          const isPrimary = heightPercent > 80;
          const barColor = isPrimary
            ? colors.primary
            : isActive
            ? colors.secondary
            : colors.surfaceContainerHighest;

          return (
            <View key={i} style={styles.barColumn}>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${Math.max(heightPercent, 5)}%`,
                      backgroundColor: barColor,
                    },
                    isPrimary && styles.glowBar,
                  ]}
                />
              </View>
              <Text
                style={[
                  styles.dayLabel,
                  isActive && styles.dayLabelActive,
                ]}
              >
                {bar.day}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  subtitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 140,
    gap: 8,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barTrack: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
    minHeight: 6,
  },
  glowBar: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 6,
  },
  dayLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 8,
    fontSize: 9,
  },
  dayLabelActive: {
    color: colors.primary,
    fontWeight: '800',
  },
});
