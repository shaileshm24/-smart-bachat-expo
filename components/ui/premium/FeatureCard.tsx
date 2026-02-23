import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Path } from 'react-native-svg';
import { LucideIcon } from 'lucide-react-native';

interface FeatureCardProps {
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  variant?: 'orange' | 'pink' | 'blue' | 'green' | 'purple';
  onPress?: () => void;
  isDark?: boolean;
}

const cardVariants = {
  orange: {
    gradient: ['#f97316', '#ea580c', '#c2410c'],
    glow: '#fdba74',
    iconBg: 'rgba(255,255,255,0.25)',
  },
  pink: {
    gradient: ['#ec4899', '#db2777', '#be185d'],
    glow: '#f9a8d4',
    iconBg: 'rgba(255,255,255,0.25)',
  },
  blue: {
    gradient: ['#3b82f6', '#2563eb', '#1d4ed8'],
    glow: '#93c5fd',
    iconBg: 'rgba(255,255,255,0.25)',
  },
  green: {
    gradient: ['#22c55e', '#16a34a', '#15803d'],
    glow: '#86efac',
    iconBg: 'rgba(255,255,255,0.25)',
  },
  purple: {
    gradient: ['#8b5cf6', '#7c3aed', '#6d28d9'],
    glow: '#c4b5fd',
    iconBg: 'rgba(255,255,255,0.25)',
  },
};

export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  subtitle,
  icon: Icon,
  variant = 'orange',
  onPress,
  isDark = false,
}) => {
  const theme = cardVariants[variant];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={`featureGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={theme.gradient[0]} />
            <Stop offset="50%" stopColor={theme.gradient[1]} />
            <Stop offset="100%" stopColor={theme.gradient[2]} />
          </LinearGradient>
          <RadialGradient id={`featureGlow-${variant}`} cx="80%" cy="20%" r="50%">
            <Stop offset="0%" stopColor={theme.glow} stopOpacity={0.4} />
            <Stop offset="100%" stopColor={theme.glow} stopOpacity={0} />
          </RadialGradient>
          <LinearGradient id={`featureShine-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#ffffff" stopOpacity={0.2} />
            <Stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </LinearGradient>
        </Defs>
        
        <Rect x="0" y="0" width="100%" height="100%" rx={14} fill={`url(#featureGrad-${variant})`} />
        <Circle cx="85%" cy="25%" r="35" fill={`url(#featureGlow-${variant})`} />
        
        {/* Curved background shape */}
        <Path
          d="M0,60 Q40,40 80,60 T160,60 L160,100 L0,100 Z"
          fill="rgba(255,255,255,0.08)"
        />
        
        {/* Top shine */}
        <Rect x="0" y="0" width="100%" height="30" rx={14} fill={`url(#featureShine-${variant})`} />
      </Svg>

      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: theme.iconBg }]}>
          <Icon size={20} color="#ffffff" />
        </View>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 110,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  content: {
    flex: 1,
    padding: 14,
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    marginTop: 2,
  },
});

export default FeatureCard;

