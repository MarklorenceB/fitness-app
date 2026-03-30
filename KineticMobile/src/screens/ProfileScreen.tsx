import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, typography, radius } from '../theme';
import ProfileInfoCard from '../components/ProfileInfoCard';
import { mockUser, mockGoals } from '../data/mockData';

const settingsItems = [
  { icon: 'person' as const, label: 'Personal Information', color: colors.secondary },
  { icon: 'notifications' as const, label: 'Notification Settings', color: colors.secondary },
  { icon: 'shield' as const, label: 'Privacy & Security', color: colors.secondary },
];

export default function ProfileScreen() {
  const [stepGoal, setStepGoal] = useState(mockGoals.dailySteps);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarRing}>
            <Image source={{ uri: mockUser.avatarUrl }} style={styles.avatar} />
          </View>
          <Text style={styles.logo}>KINETIC</Text>
        </View>
        <Text style={styles.boltIcon}>⚡</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Profile */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.profileHero}>
          <Text style={styles.profileName}>
            {mockUser.firstName}
            {'\n'}
            {mockUser.lastName}
          </Text>
          <Text style={styles.profileMeta}>
            {mockUser.memberTier} • Joined {mockUser.memberSince}
          </Text>

          {/* Info Cards */}
          <View style={styles.infoCards}>
            <ProfileInfoCard
              label="Age"
              value={mockUser.age.toString()}
              unit="YRS"
              icon="calendar-today"
            />
            <ProfileInfoCard
              label="Weight"
              value={mockUser.weight.toString()}
              unit={mockUser.weightUnit}
              icon="monitor-weight"
            />
          </View>
        </Animated.View>

        {/* Goals Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Activity Goals</Text>
            <Text style={styles.sectionTag}>Target Focus</Text>
          </View>

          <View style={styles.goalsCard}>
            {/* Step Goal Slider */}
            <View style={styles.goalItem}>
              <View style={styles.goalLabelRow}>
                <Text style={styles.goalLabel}>Daily Step Goal</Text>
                <Text style={styles.goalValue}>{stepGoal.toLocaleString()}</Text>
              </View>
              <View style={styles.sliderTrack}>
                <View
                  style={[
                    styles.sliderFill,
                    {
                      width: `${
                        ((stepGoal - mockGoals.minSteps) /
                          (mockGoals.maxSteps - mockGoals.minSteps)) *
                        100
                      }%`,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.sliderThumb,
                    {
                      left: `${
                        ((stepGoal - mockGoals.minSteps) /
                          (mockGoals.maxSteps - mockGoals.minSteps)) *
                        100
                      }%`,
                    },
                  ]}
                />
              </View>
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLabel}>2k Min</Text>
                <Text style={styles.sliderLabel}>30k Max</Text>
              </View>
            </View>

            {/* Sub-goals */}
            <View style={styles.subGoals}>
              <View style={styles.subGoalItem}>
                <Text style={styles.subGoalLabel}>Weekly Training</Text>
                <View style={styles.subGoalValueRow}>
                  <Text style={styles.subGoalValue}>{mockGoals.weeklyTrainingDays}</Text>
                  <Text style={styles.subGoalUnit}>Days</Text>
                </View>
              </View>
              <View style={styles.subGoalItem}>
                <Text style={styles.subGoalLabel}>Active Burn</Text>
                <View style={styles.subGoalValueRow}>
                  <Text style={styles.subGoalValue}>{mockGoals.activeBurn}</Text>
                  <Text style={styles.subGoalUnit}>Kcal</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Account Settings */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsList}>
            {settingsItems.map((item, i) => (
              <TouchableOpacity key={i} style={styles.settingsItem} activeOpacity={0.85}>
                <View style={styles.settingsItemLeft}>
                  <View style={styles.settingsIconBg}>
                    <MaterialIcons name={item.icon} size={20} color={item.color} />
                  </View>
                  <Text style={styles.settingsLabel}>{item.label}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={colors.outline} />
              </TouchableOpacity>
            ))}
            {/* Logout */}
            <TouchableOpacity style={styles.settingsItem} activeOpacity={0.85}>
              <View style={styles.settingsItemLeft}>
                <View style={[styles.settingsIconBg, { backgroundColor: 'rgba(255, 115, 81, 0.1)' }]}>
                  <MaterialIcons name="logout" size={20} color={colors.error} />
                </View>
                <Text style={[styles.settingsLabel, { color: colors.error }]}>Logout</Text>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Subscription Card */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <LinearGradient
            colors={[colors.primary, colors.primaryContainer]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.proCard}
          >
            <View style={styles.proContent}>
              <Text style={styles.proTitle}>KINETIC PRO</Text>
              <Text style={styles.proSubtitle}>Unlock advanced biometric insights</Text>
              <TouchableOpacity style={styles.proBtn} activeOpacity={0.85}>
                <Text style={styles.proBtnText}>Upgrade Now</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.proBgIcon}>
              <MaterialIcons name="rocket-launch" size={140} color={colors.onPrimaryContainer} />
            </View>
          </LinearGradient>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
    fontSize: 28,
  },
  scroll: {
    paddingHorizontal: 24,
    gap: 40,
    paddingTop: 12,
    paddingBottom: 100,
  },
  profileHero: {
    gap: 8,
  },
  profileName: {
    fontWeight: '900',
    fontSize: 48,
    color: colors.primary,
    letterSpacing: -2,
    textTransform: 'uppercase',
    lineHeight: 48,
    textShadowColor: 'rgba(188, 255, 95, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  profileMeta: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontWeight: '500',
    marginBottom: 8,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    textTransform: 'uppercase',
    fontWeight: '900',
  },
  sectionTag: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  goalsCard: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 32,
    gap: 32,
  },
  goalItem: {
    gap: 16,
  },
  goalLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  goalLabel: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  goalValue: {
    ...typography.statMd,
    color: colors.primary,
  },
  sliderTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(33, 38, 44, 0.4)',
    position: 'relative',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  sliderThumb: {
    position: 'absolute',
    top: -9,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    marginLeft: -12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderLabel: {
    ...typography.labelSm,
    color: colors.outline,
    fontSize: 9,
  },
  subGoals: {
    flexDirection: 'row',
    gap: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(68, 72, 77, 0.2)',
    paddingTop: 24,
  },
  subGoalItem: {
    flex: 1,
    gap: 4,
  },
  subGoalLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 9,
  },
  subGoalValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subGoalValue: {
    ...typography.statSm,
    color: colors.onSurface,
  },
  subGoalUnit: {
    ...typography.bodySm,
    color: colors.outline,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  settingsList: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    gap: 1,
    backgroundColor: 'rgba(68, 72, 77, 0.1)',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: colors.surfaceContainerLow,
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  settingsIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsLabel: {
    ...typography.bodyMd,
    color: colors.onSurface,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  proCard: {
    borderRadius: radius.lg,
    padding: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  proContent: {
    gap: 8,
    zIndex: 10,
  },
  proTitle: {
    ...typography.headlineLg,
    color: colors.onPrimaryContainer,
    textTransform: 'uppercase',
    fontWeight: '900',
  },
  proSubtitle: {
    ...typography.labelSm,
    color: colors.onPrimaryContainer,
    opacity: 0.8,
    fontWeight: '700',
  },
  proBtn: {
    backgroundColor: colors.onPrimaryContainer,
    borderRadius: radius.full,
    paddingVertical: 10,
    paddingHorizontal: 24,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  proBtnText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '900',
  },
  proBgIcon: {
    position: 'absolute',
    right: -32,
    bottom: -32,
    opacity: 0.2,
  },
});
