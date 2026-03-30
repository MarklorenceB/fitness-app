import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, radius, shadows } from '../theme';
import ActivityModeButton from '../components/ActivityModeButton';
import StepSummaryCard from '../components/StepSummaryCard';
import { mapImageUrl, mockActivitySession } from '../data/mockData';
import { formatTime } from '../lib/utils';

type Mode = 'walking' | 'jogging' | 'running';
type Status = 'idle' | 'active' | 'paused';

const modeConfig: Record<Mode, { label: string; stepsPerSec: number }> = {
  walking: { label: 'Walking', stepsPerSec: 1.8 },
  jogging: { label: 'Jogging', stepsPerSec: 2.8 },
  running: { label: 'Running', stepsPerSec: 4.2 },
};

export default function ActivityScreen() {
  const [mode, setMode] = useState<Mode>('jogging');
  const [status, setStatus] = useState<Status>('active');
  const [elapsed, setElapsed] = useState(1458);
  const [steps, setSteps] = useState(4128);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scale = useSharedValue(1);
  useEffect(() => {
    if (status === 'active') {
      scale.value = withRepeat(withTiming(1.02, { duration: 1500 }), -1, true);
    } else {
      scale.value = withTiming(1);
    }
  }, [status]);

  const animatedTimerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const tick = useCallback(() => {
    setElapsed((e) => e + 1);
    setSteps((s) => s + Math.round(modeConfig[mode].stepsPerSec + (Math.random() - 0.5)));
  }, [mode]);

  useEffect(() => {
    if (status === 'active') {
      intervalRef.current = setInterval(tick, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [status, tick]);

  const distance = (steps * 0.762) / 1000;
  const calories = Math.round(steps * 0.04);

  const handlePlayPause = () => {
    setStatus((s) => (s === 'active' ? 'paused' : 'active'));
  };

  const handleStop = () => {
    setStatus('idle');
    setElapsed(0);
    setSteps(0);
  };

  const handleStart = () => {
    setStatus('active');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <View style={styles.avatarPlaceholder} />
        </View>
        <Text style={styles.logo}>KINETIC</Text>
        <Text style={styles.boltIcon}>⚡</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Live Session Badge */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.titleSection}>
          {status !== 'idle' && (
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveBadgeText}>Live Session</Text>
            </View>
          )}
          <Text style={styles.sessionTitle}>
            {status === 'idle' ? 'Start Session' : 'Morning Sprint'}
          </Text>
        </Animated.View>

        {/* Mode Selector */}
        <Animated.View entering={FadeInDown.delay(150).duration(500)} style={styles.modeRow}>
          {(Object.keys(modeConfig) as Mode[]).map((m) => (
            <ActivityModeButton
              key={m}
              label={modeConfig[m].label}
              active={mode === m}
              onPress={() => status === 'idle' && setMode(m)}
              disabled={status !== 'idle' && mode !== m}
            />
          ))}
        </Animated.View>

        {/* Timer & Stats Hero */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <View style={styles.timerCard}>
            <View style={styles.timerBgIcon}>
              <MaterialIcons name="fitness-center" size={80} color={colors.onSurface} />
            </View>
            <Animated.View style={[styles.timerCenter, animatedTimerStyle]}>
              <Text style={styles.timerValue}>{formatTime(elapsed)}</Text>
            </Animated.View>
            <View style={styles.timerStats}>
              <View style={styles.timerStatItem}>
                <Text style={styles.timerStatValue}>{distance.toFixed(2)}</Text>
                <Text style={styles.timerStatLabel}>Miles</Text>
              </View>
              <View style={styles.timerDivider} />
              <View style={styles.timerStatItem}>
                <Text style={styles.timerStatValue}>164</Text>
                <Text style={styles.timerStatLabel}>BPM</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Map View */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.mapContainer}>
          <Image source={{ uri: mapImageUrl }} style={styles.mapImage} />
          <LinearGradient
            colors={['rgba(10,15,19,0)', 'rgba(10,15,19,0.9)']}
            style={styles.mapGradient}
          />
          <View style={styles.mapOverlay}>
            <View style={styles.paceCard}>
              <Text style={styles.paceLabel}>Current Pace</Text>
              <Text style={styles.paceValue}>
                7'12" <Text style={styles.paceUnit}>/mi</Text>
              </Text>
            </View>
            <TouchableOpacity style={styles.locationBtn} activeOpacity={0.85}>
              <MaterialIcons name="my-location" size={20} color={colors.onSurface} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Secondary Stats */}
        <Animated.View entering={FadeInDown.delay(350).duration(500)} style={styles.secondaryStats}>
          <StepSummaryCard
            label="Steps"
            value={steps.toLocaleString()}
            unit=""
            icon="directions-walk"
            iconColor={colors.secondary}
          />
          <StepSummaryCard
            label="Calories"
            value={calories.toString()}
            unit="kcal"
            icon="local-fire-department"
            iconColor={colors.tertiary}
          />
        </Animated.View>

        {/* Controls */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.controls}>
          {status === 'idle' ? (
            <TouchableOpacity onPress={handleStart} activeOpacity={0.85}>
              <LinearGradient
                colors={[colors.primary, colors.primaryContainer]}
                style={[styles.playBtn, shadows.pulseGlow]}
              >
                <MaterialIcons name="play-arrow" size={48} color={colors.onPrimary} />
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={styles.controlBtn}
                onPress={handleStop}
                activeOpacity={0.85}
              >
                <MaterialIcons name="stop" size={28} color={colors.onSurface} />
              </TouchableOpacity>
              <TouchableOpacity onPress={handlePlayPause} activeOpacity={0.85}>
                <LinearGradient
                  colors={[colors.primary, colors.primaryContainer]}
                  style={[styles.mainControlBtn, shadows.pulseGlow]}
                >
                  <MaterialIcons
                    name={status === 'active' ? 'pause' : 'play-arrow'}
                    size={48}
                    color={colors.onPrimary}
                  />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlBtn} activeOpacity={0.85}>
                <MaterialIcons name="camera-alt" size={28} color={colors.onSurface} />
              </TouchableOpacity>
            </>
          )}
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
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceContainerHigh,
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
    gap: 24,
    paddingTop: 12,
    paddingBottom: 100,
  },
  titleSection: {
    alignItems: 'center',
    gap: 8,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(188, 255, 95, 0.1)',
    borderRadius: radius.full,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  liveBadgeText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  sessionTitle: {
    ...typography.displaySm,
    color: colors.onSurface,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  modeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timerCard: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.lg,
    padding: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  timerBgIcon: {
    position: 'absolute',
    top: 24,
    right: 24,
    opacity: 0.1,
  },
  timerCenter: {
    alignItems: 'center',
    marginBottom: 16,
  },
  timerValue: {
    fontWeight: '900',
    fontSize: 72,
    color: colors.primary,
    letterSpacing: -3,
    lineHeight: 80,
    textShadowColor: 'rgba(188, 255, 95, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  timerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(68, 72, 77, 0.1)',
    paddingTop: 24,
  },
  timerStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  timerStatValue: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  timerStatLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  timerDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(68, 72, 77, 0.2)',
  },
  mapContainer: {
    height: 220,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainer,
  },
  mapImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  mapGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  paceCard: {
    backgroundColor: 'rgba(38, 45, 51, 0.8)',
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  paceLabel: {
    ...typography.labelSm,
    color: colors.primary,
    fontSize: 9,
    marginBottom: 4,
  },
  paceValue: {
    ...typography.titleLg,
    color: colors.onSurface,
    fontWeight: '700',
  },
  paceUnit: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontWeight: '500',
  },
  locationBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(38, 45, 51, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryStats: {
    flexDirection: 'row',
    gap: 16,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    paddingVertical: 8,
  },
  playBtn: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainControlBtn: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(68, 72, 77, 0.1)',
  },
});
