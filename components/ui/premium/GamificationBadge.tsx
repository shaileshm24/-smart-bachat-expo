import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';

interface GamificationBadgeProps {
  emoji: string;
  value: string | number;
  label: string;
  glowColor?: string;
  isDark?: boolean;
}

export const GamificationBadge: React.FC<GamificationBadgeProps> = ({
  emoji,
  value,
  label,
  glowColor = '#fbbf24',
  isDark = false,
}) => {
  const cardBg = isDark ? '#1e293b' : '#ffffff';
  const borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  const textColor = isDark ? '#f1f5f9' : '#1e293b';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor }]}>
      {/* Glow effect */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="badgeGlow" cx="50%" cy="30%" r="50%">
            <Stop offset="0%" stopColor={glowColor} stopOpacity={isDark ? 0.12 : 0.1} />
            <Stop offset="100%" stopColor={glowColor} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="50%" cy="35%" r="40" fill="url(#badgeGlow)" />
      </Svg>

      <Text style={styles.emoji}>{emoji}</Text>
      <View style={styles.info}>
        <Text style={[styles.value, { color: textColor }]}>{value}</Text>
        <Text style={[styles.label, { color: mutedColor }]}>{label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  emoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
});

export default GamificationBadge;

