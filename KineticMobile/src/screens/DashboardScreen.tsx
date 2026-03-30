import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, typography, radius } from '../theme';
import ProgressRing from '../components/ProgressRing';
import StatCard from '../components/StatCard';
import MotivationalBanner from '../components/MotivationalBanner';
import HistoryChartCard from '../components/HistoryChartCard';
import { mockDashboard, mockRecentActivity, mockWeeklyData, mockUser } from '../data/mockData';
import { formatNumber } from '../lib/utils';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const progress = Math.min((mockDashboard.steps / mockDashboard.goal) * 100, 100);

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
        {/* Hero Progress Ring */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.ringSection}>
          <ProgressRing progress={progress} size={260} strokeWidth={10}>
            <Text style={styles.stepsValue}>{formatNumber(mockDashboard.steps)}</Text>
            <Text style={styles.stepsLabel}>Daily Steps</Text>
          </ProgressRing>

          <MotivationalBanner progress={progress} />
        </Animated.View>

        {/* Stat Cards Row */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.statsRow}>
          <StatCard
            label="Calories"
            value={formatNumber(mockDashboard.calories)}
            unit="kcal"
            icon="local-fire-department"
            iconColor={colors.secondary}
          />
          <StatCard
            label="Distance"
            value={mockDashboard.distance.toString()}
            unit={mockDashboard.distanceUnit}
            icon="straighten"
            iconColor={colors.tertiary}
          />
        </Animated.View>

        {/* Recent Pulse Section */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Pulse</Text>
            <Text style={styles.sectionLink}>View All</Text>
          </View>

          {/* Large Activity Card */}
          <View style={styles.activityCard}>
            <Image
              source={{ uri: mockRecentActivity.imageUrl }}
              style={styles.activityImage}
            />
            <LinearGradient
              colors={['transparent', colors.background]}
              style={styles.activityGradient}
            />
            <View style={styles.activityContent}>
              <View style={styles.activityBadgeRow}>
                <View style={styles.activityBadge}>
                  <Text style={styles.activityBadgeText}>{mockRecentActivity.intensity}</Text>
                </View>
                <Text style={styles.activityTime}>{mockRecentActivity.timeAgo}</Text>
              </View>
              <Text style={styles.activityTitle}>{mockRecentActivity.title}</Text>
              <Text style={styles.activitySubtitle}>
                Average Heart Rate: {mockRecentActivity.avgBPM} BPM
              </Text>
            </View>
          </View>

          {/* Mini Cards Row */}
          <View style={styles.miniCardsRow}>
            <View style={styles.miniCard}>
              <View style={styles.miniCardHeader}>
                <Text style={styles.miniCardIcon}>❤️</Text>
                <View style={styles.miniTrend}>
                  <Text style={styles.miniTrendText}>↑</Text>
                </View>
              </View>
              <Text style={styles.miniCardValue}>{mockDashboard.restingBPM}</Text>
              <Text style={styles.miniCardLabel}>Resting BPM</Text>
            </View>
            <View style={styles.miniCard}>
              <View style={styles.miniCardHeader}>
                <Text style={styles.miniCardIconBlue}>🌙</Text>
                <View style={styles.liveDot} />
              </View>
              <Text style={styles.miniCardValue}>{mockDashboard.recovery}%</Text>
              <Text style={styles.miniCardLabel}>Recovery</Text>
            </View>
          </View>
        </Animated.View>

        {/* Weekly Intensity Chart */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <HistoryChartCard
            title="Weekly Intensity"
            subtitle="+12% vs LW"
            data={mockWeeklyData.map((d, i) => ({
              day: d.day,
              value: d.steps,
              active: i === 4,
            }))}
          />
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
  ringSection: {
    alignItems: 'center',
    gap: 20,
    paddingVertical: 16,
  },
  stepsValue: {
    ...typography.statHero,
    color: colors.primary,
    textShadowColor: 'rgba(188, 255, 95, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  stepsLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
  },
  sectionTitle: {
    ...typography.headlineSm,
    color: colors.onSurface,
    textTransform: 'uppercase',
    fontWeight: '800',
  },
  sectionLink: {
    ...typography.labelSm,
    color: colors.primary,
  },
  activityCard: {
    height: 200,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainer,
  },
  activityImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  activityGradient: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.8,
  },
  activityContent: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
  },
  activityBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  activityBadge: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  activityBadgeText: {
    ...typography.labelSm,
    color: colors.onPrimary,
    fontWeight: '900',
    fontSize: 9,
  },
  activityTime: {
    ...typography.labelSm,
    color: 'rgba(241, 244, 250, 0.6)',
    fontSize: 9,
  },
  activityTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    textTransform: 'uppercase',
  },
  activitySubtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  miniCardsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  miniCard: {
    flex: 1,
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 20,
    height: 140,
    justifyContent: 'space-between',
  },
  miniCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  miniCardIcon: {
    fontSize: 20,
  },
  miniCardIconBlue: {
    fontSize: 20,
  },
  miniTrend: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 115, 81, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniTrendText: {
    color: colors.error,
    fontSize: 12,
    fontWeight: '700',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.secondary,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  miniCardValue: {
    ...typography.statLg,
    color: colors.onSurface,
  },
  miniCardLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 9,
  },
});
