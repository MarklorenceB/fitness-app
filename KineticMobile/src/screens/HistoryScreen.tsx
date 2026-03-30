import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, typography, radius } from '../theme';
import HistoryChartCard from '../components/HistoryChartCard';
import { mockWeeklyData, mockRecords, mockHistory, mockUser } from '../data/mockData';

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <Image source={{ uri: mockUser.avatarUrl }} style={styles.avatar} />
        </View>
        <Text style={styles.logo}>KINETIC</Text>
        <Text style={styles.boltIcon}>⚡</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <View style={styles.heroHeader}>
            <View>
              <Text style={styles.heroLabel}>Weekly Momentum</Text>
              <Text style={styles.heroTitle}>PULSE</Text>
            </View>
            <View style={styles.heroRight}>
              <Text style={styles.heroValue}>14.2</Text>
              <Text style={styles.heroUnit}>HRS</Text>
            </View>
          </View>

          {/* Weekly Chart */}
          <HistoryChartCard
            title=""
            data={mockWeeklyData.map((d, i) => ({
              day: d.day,
              value: d.steps,
              active: i === 2,
            }))}
          />
        </Animated.View>

        {/* Records / Badges */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Records</Text>
            <View style={styles.sectionLine} />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.badgesScroll}
          >
            {mockRecords.map((record) => (
              <View
                key={record.id}
                style={[styles.recordCard, record.locked && styles.recordCardLocked]}
              >
                <View style={[styles.recordIconBg, { backgroundColor: record.bgColor }]}>
                  <MaterialIcons
                    name={record.icon as any}
                    size={24}
                    color={record.color}
                  />
                </View>
                <Text style={styles.recordLabel}>{record.title}</Text>
                <Text style={[styles.recordValue, { color: record.color }]}>
                  {record.value}
                </Text>
              </View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* History List */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>History</Text>
            <View style={styles.sectionLine} />
          </View>
          <View style={styles.historyList}>
            {mockHistory.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.historyItem}
                activeOpacity={0.85}
              >
                <View style={styles.historyAvatar}>
                  <Image source={{ uri: item.imageUrl }} style={styles.historyImage} />
                </View>
                <View style={styles.historyContent}>
                  <View style={styles.historyTitleRow}>
                    <Text style={styles.historyTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.historyDate}>{item.date}</Text>
                  </View>
                  <View style={styles.historyStatsRow}>
                    {item.duration && (
                      <View style={styles.historyStatItem}>
                        <MaterialIcons name="schedule" size={14} color={colors.secondary} />
                        <Text style={styles.historyStat}>{item.duration}</Text>
                      </View>
                    )}
                    {item.calories && (
                      <View style={styles.historyStatItem}>
                        <MaterialIcons
                          name="local-fire-department"
                          size={14}
                          color={colors.primary}
                        />
                        <Text style={styles.historyStat}>{item.calories}</Text>
                      </View>
                    )}
                    {item.stat1 && (
                      <View style={styles.historyStatItem}>
                        <MaterialIcons name="straighten" size={14} color={colors.secondary} />
                        <Text style={styles.historyStat}>{item.stat1}</Text>
                      </View>
                    )}
                    {item.stat2 && (
                      <View style={styles.historyStatItem}>
                        <MaterialIcons name="speed" size={14} color={colors.primary} />
                        <Text style={styles.historyStat}>{item.stat2}</Text>
                      </View>
                    )}
                  </View>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={colors.primary} />
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 12,
    backgroundColor: colors.headerBackground,
  },
  avatarRing: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(188, 255, 95, 0.2)',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  logo: {
    fontWeight: '900',
    fontSize: 24,
    color: colors.primary,
    letterSpacing: -1,
    fontStyle: 'italic',
    textTransform: 'uppercase',
  },
  boltIcon: {
    fontSize: 24,
  },
  scroll: {
    paddingHorizontal: 24,
    gap: 32,
    paddingTop: 12,
    paddingBottom: 100,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  heroLabel: {
    ...typography.labelSm,
    color: colors.primary,
    marginBottom: 4,
  },
  heroTitle: {
    ...typography.displaySm,
    color: colors.onSurface,
    textTransform: 'uppercase',
  },
  heroRight: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  heroValue: {
    ...typography.statMd,
    color: colors.secondary,
  },
  heroUnit: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  section: {
    gap: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sectionTitle: {
    ...typography.headlineSm,
    color: colors.onSurface,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(68, 72, 77, 0.3)',
  },
  badgesScroll: {
    gap: 16,
    paddingRight: 24,
  },
  recordCard: {
    width: 120,
    aspectRatio: 1,
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  recordCardLocked: {
    opacity: 0.5,
  },
  recordIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    fontSize: 9,
  },
  recordValue: {
    ...typography.titleMd,
    fontWeight: '900',
  },
  historyList: {
    gap: 12,
  },
  historyItem: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  historyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  historyImage: {
    width: '100%',
    height: '100%',
  },
  historyContent: {
    flex: 1,
    gap: 6,
  },
  historyTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  historyTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
    textTransform: 'uppercase',
    fontWeight: '900',
    flex: 1,
    letterSpacing: -0.5,
  },
  historyDate: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 9,
  },
  historyStatsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  historyStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  historyStat: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
