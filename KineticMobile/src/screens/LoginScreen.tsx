import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { colors, typography, radius, shadows } from '../theme';
import { loginHeroUrl } from '../data/mockData';

const { width, height } = Dimensions.get('window');

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Background Image */}
      <Image source={{ uri: loginHeroUrl }} style={styles.bgImage} />
      <LinearGradient
        colors={['transparent', 'rgba(10,15,19,0.6)', colors.background]}
        style={styles.bgGradient}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Branding */}
          <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.branding}>
            <Text style={styles.logo}>KINETIC</Text>
            <Text style={styles.tagline}>
              Precision performance.{' '}
              <Text style={styles.taglineBold}>Unleash your pulse.</Text>
            </Text>
          </Animated.View>

          {/* Glass Panel */}
          <Animated.View entering={FadeInUp.delay(300).duration(600)} style={styles.glassPanel}>
            {/* Google Sign-In */}
            <TouchableOpacity
              style={styles.googleBtn}
              onPress={handleLogin}
              activeOpacity={0.85}
            >
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or email</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Input Fields */}
            <View style={styles.inputGroup}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  placeholderTextColor="rgba(168, 171, 177, 0.5)"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="rgba(168, 171, 177, 0.5)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>
            </View>

            {/* Main Action */}
            <TouchableOpacity onPress={handleLogin} activeOpacity={0.85}>
              <LinearGradient
                colors={[colors.primary, colors.primaryContainer]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.loginBtn, shadows.neonShadow]}
              >
                <Text style={styles.loginBtnText}>Start Training</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Footer Links */}
            <View style={styles.footerLinks}>
              <Text style={styles.footerText}>
                Don't have an account?{' '}
                <Text style={styles.footerLink}>Sign Up</Text>
              </Text>
              <TouchableOpacity>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Legal */}
          <Animated.View entering={FadeInUp.delay(500).duration(600)} style={styles.legal}>
            <Text style={styles.legalText}>
              By continuing, you agree to Kinetic's{'\n'}
              <Text style={styles.legalLink}>Terms of Service</Text> &{' '}
              <Text style={styles.legalLink}>Privacy Policy</Text>
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: { flex: 1 },
  bgImage: {
    width: width,
    height: height * 0.6,
    position: 'absolute',
    top: 0,
    opacity: 0.7,
  },
  bgGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.65,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: height * 0.3,
  },
  branding: {
    marginBottom: 32,
  },
  logo: {
    fontWeight: '900',
    fontSize: 56,
    color: colors.primary,
    letterSpacing: -3,
    fontStyle: 'italic',
    textTransform: 'uppercase',
    lineHeight: 56,
    textShadowColor: 'rgba(188, 255, 95, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    marginBottom: 12,
  },
  tagline: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
    lineHeight: 26,
  },
  taglineBold: {
    color: colors.onSurface,
    fontWeight: '700',
  },
  glassPanel: {
    backgroundColor: colors.glassPanelBackground,
    borderRadius: radius.lg,
    padding: 32,
    gap: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.06,
    shadowRadius: 40,
    elevation: 8,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(38, 45, 51, 0.8)',
    borderRadius: radius.full,
    paddingVertical: 16,
    gap: 12,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.onSurface,
  },
  googleText: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(68, 72, 77, 0.3)',
  },
  dividerText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 9,
  },
  inputGroup: {
    gap: 16,
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
  },
  input: {
    paddingVertical: 14,
    color: colors.onSurface,
    fontSize: 16,
    fontWeight: '400',
  },
  loginBtn: {
    borderRadius: radius.full,
    paddingVertical: 20,
    alignItems: 'center',
  },
  loginBtnText: {
    ...typography.labelLg,
    color: colors.onPrimary,
    fontWeight: '900',
    fontSize: 18,
    letterSpacing: -0.5,
  },
  footerLinks: {
    alignItems: 'center',
    gap: 12,
  },
  footerText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  footerLink: {
    color: colors.primary,
    fontWeight: '700',
  },
  forgotText: {
    ...typography.labelSm,
    color: 'rgba(168, 171, 177, 0.6)',
    fontSize: 10,
  },
  legal: {
    marginTop: 32,
    alignItems: 'center',
  },
  legalText: {
    ...typography.labelSm,
    color: 'rgba(168, 171, 177, 0.4)',
    textAlign: 'center',
    lineHeight: 16,
    fontSize: 9,
  },
  legalLink: {
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(188, 255, 95, 0.3)',
  },
});
