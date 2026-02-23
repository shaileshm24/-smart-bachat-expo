import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';
import { LucideIcon } from 'lucide-react-native';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
  iconBgColor: string;
  trend?: 'up' | 'down' | 'neutral';
  isDark?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon: Icon,
  iconColor,
  iconBgColor,
  trend = 'neutral',
  isDark = false,
}) => {
  const cardBg = isDark ? '#1e293b' : '#ffffff';
  const borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  const textColor = isDark ? '#f1f5f9' : '#1e293b';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';

  const valueColor = trend === 'up' 
    ? (isDark ? '#4ade80' : '#22c55e')
    : trend === 'down' 
      ? (isDark ? '#f87171' : '#ef4444')
      : textColor;

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor }]}>
      {/* Subtle glow effect */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="statGlow" cx="30%" cy="30%" r="60%">
            <Stop offset="0%" stopColor={iconColor} stopOpacity={isDark ? 0.08 : 0.06} />
            <Stop offset="100%" stopColor={iconColor} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="30%" cy="30%" r="50" fill="url(#statGlow)" />
      </Svg>

      <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
        <Icon size={20} color={iconColor} />
      </View>
      
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
      <Text style={[styles.label, { color: mutedColor }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default StatCard;

