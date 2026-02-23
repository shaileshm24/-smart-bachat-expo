import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Ellipse } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface GradientBackgroundProps {
  variant?: 'hero' | 'card' | 'accent';
  isDark?: boolean;
  style?: any;
  children?: React.ReactNode;
}

// Premium gradient colors
const gradientColors = {
  light: {
    hero: {
      start: '#1a5d1a',
      mid: '#2e7d32',
      end: '#4caf50',
      glow: '#ffd54f',
    },
    card: {
      start: '#ffffff',
      end: '#f8fafc',
    },
  },
  dark: {
    hero: {
      start: '#0d2818',
      mid: '#134e2a',
      end: '#1a5d3a',
      glow: '#4a7c59',
    },
    card: {
      start: '#1e293b',
      end: '#0f172a',
    },
  },
};

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  variant = 'hero',
  isDark = false,
  style,
  children,
}) => {
  const colors = isDark ? gradientColors.dark : gradientColors.light;

  if (variant === 'hero') {
    return (
      <View style={[styles.container, style]}>
        <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="xMidYMid slice">
          <Defs>
            <LinearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={colors.hero.start} />
              <Stop offset="50%" stopColor={colors.hero.mid} />
              <Stop offset="100%" stopColor={colors.hero.end} />
            </LinearGradient>
            <RadialGradient id="glowEffect" cx="80%" cy="30%" r="50%">
              <Stop offset="0%" stopColor={colors.hero.glow} stopOpacity={0.3} />
              <Stop offset="100%" stopColor={colors.hero.glow} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGradient)" />
          <Ellipse cx="85%" cy="25%" rx="120" ry="100" fill="url(#glowEffect)" />
        </Svg>
        {children}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="cardGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={colors.card.start} />
            <Stop offset="100%" stopColor={colors.card.end} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#cardGradient)" />
      </Svg>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});

export default GradientBackground;

