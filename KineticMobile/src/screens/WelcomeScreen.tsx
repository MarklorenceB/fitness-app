import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { colors, typography, radius, shadows } from '../theme';
import PrimaryButton from '../components/PrimaryButton';
import { heroImageUrl, mockDashboard } from '../data/mockData';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }: any) {
  const goToMain = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Fixed Header */}
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <View style={styles.avatarInner} />
        </View>
        <Text style={styles.logo}>KINETIC</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          activeOpacity={0.8}
        >
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Editorial Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.heroSection}>
          <Image source={{ uri: heroImageUrl }} style={styles.heroImage} />
          <LinearGradient
            colors={['transparent', 'rgba(10,15,19,0.4)', colors.background]}
            style={styles.heroGradient}
          />
          <View style={styles.heroContent}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Performance Elite</Text>
            </View>
            <Text style={styles.heroTitle}>
              Beyond{'\n'}
              <Text style={styles.heroTitleAccent}>Velocity</Text>
            </Text>
            <Text style={styles.heroSubtitle}>
              Engineered for those who treat data as fuel and movement as a masterpiece.
            </Text>
          </View>
        </Animated.View>

        {/* Bento Stats Grid */}
        <Animated.View entering={FadeInDown.delay(400).duration(600)} style={styles.bentoGrid}>
          {/* Wide card */}
          <View style={[styles.bentoCardWide, styles.accentBorder]}>
            <View style={styles.bentoCardHeader}>
              <Text style={styles.bentoLabel}>Weekly Volume</Text>
              <MaterialIcons name="trending-up" size={24} color={colors.primary} />
            </View>
            <View style={styles.bentoValueRow}>
              <Text style={styles.bentoValueLg}>{mockDashboard.weeklyVolume}</Text>
              <Text style={styles.bentoUnit}>Miles</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '78%' }]} />
            </View>
          </View>

          {/* Small cards row */}
          <View style={styles.bentoSmallRow}>
            <View style={styles.bentoCardSmall}>
              <View style={styles.bentoSmallHeader}>
                <MaterialIcons name="favorite" size={18} color={colors.error} />
                <Text style={styles.bentoSmallLabel}>Pulse</Text>
              </View>
              <Text style={styles.bentoSmallValue}>142</Text>
              <Text style={styles.bentoSmallUnit}>BPM resting</Text>
            </View>
            <View style={styles.bentoCardSmall}>
              <View style={styles.bentoSmallHeader}>
                <MaterialIcons name="speed" size={18} color={colors.secondary} />
                <Text style={styles.bentoSmallLabel}>Flow</Text>
              </View>
              <Text style={[styles.bentoSmallValue, { color: colors.secondary }]}>
                {mockDashboard.flowIndex}
              </Text>
              <Text style={styles.bentoSmallUnit}>Index Score</Text>
            </View>
          </View>
        </Animated.View>

        {/* CTA Card */}
        <Animated.View entering={FadeInUp.delay(500).duration(600)}>
          <LinearGradient
            colors={[colors.primaryContainer, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaCard}
          >
            <View style={styles.ctaGlow} />
            <View style={{ zIndex: 10 }}>
              <Text style={styles.ctaTitle}>
                Start Your{'\n'}Session
              </Text>
              <Text style={styles.ctaSubtitle}>
                Synchronize your biometric data with our kinetic engine.
              </Text>
              <PrimaryButton
                title="GET STARTED"
                onPress={goToMain}
                variant="dark"
                style={{ marginTop: 20 }}
              />
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Daily Pulse Carousel */}
        <Animated.View entering={FadeInUp.delay(600).duration(600)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Daily Pulse</Text>
            <Text style={styles.sectionLink}>View All</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselScroll}
          >
            <View style={styles.carouselCard}>
              <View style={styles.carouselImagePlaceholder}>
                <MaterialIcons name="self-improvement" size={32} color={colors.onSurfaceVariant} />
              </View>
              <Text style={styles.carouselText}>Recovery Protocol: Zone 2</Text>
            </View>
            <View style={styles.carouselCard}>
              <View style={styles.carouselImagePlaceholder}>
                <MaterialIcons name="directions-run" size={32} color={colors.onSurfaceVariant} />
              </View>
              <Text style={styles.carouselText}>The Kinetic Gear Shift</Text>
            </View>
          </ScrollView>
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Nav Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]} onPress={goToMain}>
          <MaterialIcons name="grid-view" size={24} color={colors.primary} />
          <Text style={[styles.navLabel, styles.navLabelActive]}>DASH</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={goToMain}>
          <MaterialIcons name="fitness-center" size={24} color="rgba(100,116,139,0.8)" />
          <Text style={styles.navLabel}>TRAIN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={goToMain}>
          <MaterialIcons name="favorite" size={24} color="rgba(100,116,139,0.8)" />
          <Text style={styles.navLabel}>PULSE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={goToMain}>
          <MaterialIcons name="settings" size={24} color="rgba(100,116,139,0.8)" />
          <Text style={styles.navLabel}>GEAR</Text>
        </TouchableOpacity>
      </View>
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
    zIndex: 50,
  },
  avatarRing: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(188, 255, 95, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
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
  signInText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  scroll: {
    paddingHorizontal: 24,
    gap: 32,
    paddingBottom: 120,
  },
  heroSection: {
    height: 400,
    borderRadius: radius.lg,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    padding: 24,
    gap: 12,
    zIndex: 10,
  },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  badgeText: {
    ...typography.labelSm,
    color: colors.onPrimary,
    fontWeight: '900',
    fontSize: 9,
  },
  heroTitle: {
    ...typography.displayLg,
    color: colors.onSurface,
    fontStyle: 'italic',
    textTransform: 'uppercase',
    lineHeight: 52,
    textShadowColor: 'rgba(188, 255, 95, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  heroTitleAccent: {
    color: colors.primary,
  },
  heroSubtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    maxWidth: 280,
    lineHeight: 20,
  },
  bentoGrid: {
    gap: 16,
  },
  bentoCardWide: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 24,
    height: 160,
    justifyContent: 'space-between',
  },
  accentBorder: {
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  bentoCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bentoLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  bentoValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  bentoValueLg: {
    fontWeight: '900',
    fontSize: 52,
    color: colors.primary,
    letterSpacing: -3,
  },
  bentoUnit: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(33, 38, 44, 0.2)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  bentoSmallRow: {
    flexDirection: 'row',
    gap: 16,
  },
  bentoCardSmall: {
    flex: 1,
    backgroundColor: colors.glassBackground,
    borderRadius: radius.lg,
    padding: 20,
    aspectRatio: 1,
    justifyContent: 'space-between',
  },
  bentoSmallHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bentoSmallLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 9,
  },
  bentoSmallValue: {
    fontWeight: '900',
    fontSize: 36,
    color: colors.onSurface,
    letterSpacing: -1.5,
  },
  bentoSmallUnit: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 9,
    letterSpacing: -0.5,
  },
  ctaCard: {
    borderRadius: radius.lg,
    padding: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  ctaGlow: {
    position: 'absolute',
    right: -40,
    top: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(188, 255, 95, 0.2)',
  },
  ctaTitle: {
    ...typography.headlineLg,
    color: colors.onPrimaryContainer,
    textTransform: 'uppercase',
    lineHeight: 32,
  },
  ctaSubtitle: {
    ...typography.bodyMd,
    color: 'rgba(54, 87, 0, 0.7)',
    marginTop: 8,
    maxWidth: 200,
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
    ...typography.headlineSm,
    color: colors.onSurface,
    fontStyle: 'italic',
    textTransform: 'uppercase',
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  sectionLink: {
    ...typography.labelSm,
    color: colors.primary,
  },
  carouselScroll: {
    gap: 16,
  },
  carouselCard: {
    width: 200,
    backgroundColor: colors.glassBackground,
    borderRadius: radius.md,
    padding: 16,
    gap: 12,
  },
  carouselImagePlaceholder: {
    height: 96,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselText: {
    ...typography.bodySm,
    color: colors.onSurface,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: -0.3,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
    backgroundColor: 'rgba(10, 15, 19, 0.8)',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 20,
  },
  navItem: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  navItemActive: {
    backgroundColor: 'rgba(188, 255, 95, 0.1)',
    borderRadius: 999,
    paddingHorizontal: 16,
  },
  navLabel: {
    fontWeight: '700',
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: 4,
    color: 'rgba(100,116,139,0.8)',
  },
  navLabelActive: {
    color: colors.primary,
  },
});
