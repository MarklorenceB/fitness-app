import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, typography, radius } from '../theme';
import { getMotivationalMessage } from '../lib/utils';

interface MotivationalBannerProps {
  progress: number;
}

export default function MotivationalBanner({ progress }: MotivationalBannerProps) {
  const message = getMotivationalMessage(progress);

  return (
    <View style={styles.banner}>
      <MaterialIcons
        name="auto-awesome"
        size={16}
        color={colors.primary}
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(188, 255, 95, 0.08)',
    borderRadius: radius.full,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: 'center',
  },
  text: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontWeight: '500',
  },
});
