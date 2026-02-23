import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle } from 'react-native-svg';

interface GlassmorphicCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  isDark?: boolean;
  variant?: 'default' | 'elevated' | 'subtle';
  borderRadius?: number;
  accentColor?: string;
  showGlow?: boolean;
}

export const GlassmorphicCard: React.FC<GlassmorphicCardProps> = ({
  children,
  style,
  isDark = false,
  variant = 'default',
  borderRadius = 20,
  accentColor,
  showGlow = false,
}) => {
  const getBackgroundColors = () => {
    if (isDark) {
      switch (variant) {
        case 'elevated':
          return { bg: 'rgba(30, 41, 59, 0.98)', border: 'rgba(255,255,255,0.12)', innerGlow: 'rgba(255,255,255,0.05)' };
        case 'subtle':
          return { bg: 'rgba(30, 41, 59, 0.75)', border: 'rgba(255,255,255,0.06)', innerGlow: 'rgba(255,255,255,0.02)' };
        default:
          return { bg: 'rgba(30, 41, 59, 0.92)', border: 'rgba(255,255,255,0.08)', innerGlow: 'rgba(255,255,255,0.03)' };
      }
    } else {
      switch (variant) {
        case 'elevated':
          return { bg: 'rgba(255, 255, 255, 0.98)', border: 'rgba(0,0,0,0.08)', innerGlow: 'rgba(255,255,255,0.8)' };
        case 'subtle':
          return { bg: 'rgba(255, 255, 255, 0.75)', border: 'rgba(0,0,0,0.04)', innerGlow: 'rgba(255,255,255,0.4)' };
        default:
          return { bg: 'rgba(255, 255, 255, 0.95)', border: 'rgba(0,0,0,0.06)', innerGlow: 'rgba(255,255,255,0.6)' };
      }
    }
  };

  const colors = getBackgroundColors();
  const glowColor = accentColor || (isDark ? '#4ade80' : '#22c55e');

  const shadowStyle = {
    shadowColor: isDark ? '#000' : '#1a5d1a',
    shadowOffset: { width: 0, height: variant === 'elevated' ? 12 : 6 },
    shadowOpacity: isDark ? 0.35 : 0.1,
    shadowRadius: variant === 'elevated' ? 20 : 14,
    elevation: variant === 'elevated' ? 10 : 5,
  };

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius,
          backgroundColor: colors.bg,
          borderColor: colors.border,
          ...shadowStyle,
        },
        style,
      ]}
    >
      {/* Background SVG effects */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          {/* Top reflection gradient */}
          <LinearGradient id="glassReflection" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#ffffff" stopOpacity={isDark ? 0.1 : 0.5} />
            <Stop offset="50%" stopColor="#ffffff" stopOpacity={0} />
          </LinearGradient>

          {/* Subtle inner glow */}
          <RadialGradient id="innerGlow" cx="50%" cy="0%" r="80%">
            <Stop offset="0%" stopColor={colors.innerGlow} />
            <Stop offset="100%" stopColor="transparent" />
          </RadialGradient>

          {/* Accent glow if enabled */}
          {showGlow && (
            <RadialGradient id="accentGlow" cx="85%" cy="85%" r="50%">
              <Stop offset="0%" stopColor={glowColor} stopOpacity={0.15} />
              <Stop offset="100%" stopColor={glowColor} stopOpacity={0} />
            </RadialGradient>
          )}
        </Defs>

        {/* Inner glow effect */}
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#innerGlow)" />

        {/* Top reflection */}
        <Rect x="0" y="0" width="100%" height="60" fill="url(#glassReflection)" />

        {/* Accent glow circle */}
        {showGlow && (
          <Circle cx="85%" cy="85%" r="60" fill="url(#accentGlow)" />
        )}

        {/* Subtle corner highlight */}
        <Circle cx="15%" cy="15%" r="30" fill="rgba(255,255,255,0.03)" />
      </Svg>

      {/* Content wrapper with padding */}
      <View style={styles.contentWrapper}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  contentWrapper: {
    padding: 16,
  },
});

export default GlassmorphicCard;

