import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Path } from 'react-native-svg';
import { LucideIcon, ChevronRight, TrendingUp } from 'lucide-react-native';

interface CategoryCardProps {
  name: string;
  amount: number;
  percentage: number;
  transactionCount: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  onPress?: () => void;
  isDark?: boolean;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  name,
  amount,
  percentage,
  transactionCount,
  icon: Icon,
  color,
  bgColor,
  onPress,
  isDark = false,
}) => {
  const cardBg = isDark ? '#1e293b' : '#ffffff';
  const borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)';
  const textColor = isDark ? '#f1f5f9' : '#1e293b';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: cardBg, borderColor }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Premium Background Effects */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          {/* Main gradient overlay */}
          <LinearGradient id={`catGrad-${name}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={color} stopOpacity={isDark ? 0.12 : 0.08} />
            <Stop offset="100%" stopColor={color} stopOpacity={0} />
          </LinearGradient>

          {/* Corner glow effect */}
          <RadialGradient id={`catGlow-${name}`} cx="90%" cy="20%" r="50%">
            <Stop offset="0%" stopColor={color} stopOpacity={isDark ? 0.2 : 0.12} />
            <Stop offset="100%" stopColor={color} stopOpacity={0} />
          </RadialGradient>

          {/* Progress gradient */}
          <LinearGradient id={`progressGrad-${name}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={color} />
            <Stop offset="100%" stopColor={color} stopOpacity={0.5} />
          </LinearGradient>
        </Defs>

        {/* Background gradient */}
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#catGrad-${name})`} />

        {/* Corner glow */}
        <Circle cx="95%" cy="15%" r="60" fill={`url(#catGlow-${name})`} />

        {/* Decorative circles */}
        <Circle cx="92%" cy="75%" r="25" fill={color} opacity={isDark ? 0.06 : 0.04} />
        <Circle cx="85%" cy="85%" r="15" fill={color} opacity={isDark ? 0.08 : 0.05} />

        {/* Subtle diagonal lines */}
        <Path
          d="M-20,100 L100,-20"
          stroke={color}
          strokeWidth={40}
          opacity={isDark ? 0.02 : 0.015}
        />
      </Svg>

      <View style={styles.content}>
        {/* Left: Icon + Info */}
        <View style={styles.leftSection}>
          <View style={[styles.iconContainer, { backgroundColor: bgColor, borderColor: `${color}30` }]}>
            <Icon size={22} color={color} />
          </View>
          <View style={styles.info}>
            <Text style={[styles.name, { color: textColor }]}>{name}</Text>
            <View style={styles.transactionRow}>
              <TrendingUp size={11} color={mutedColor} />
              <Text style={[styles.transactions, { color: mutedColor }]}>
                {transactionCount} transaction{transactionCount !== 1 ? 's' : ''}
              </Text>
            </View>
          </View>
        </View>

        {/* Right: Amount + Percentage + Arrow */}
        <View style={styles.rightSection}>
          <Text style={[styles.amount, { color: textColor }]}>
            ₹{amount.toLocaleString('en-IN')}
          </Text>
          <View style={styles.rightBottom}>
            <View style={[styles.percentBadge, { backgroundColor: bgColor }]}>
              <Text style={[styles.percentText, { color }]}>{percentage}%</Text>
            </View>
            <ChevronRight size={16} color={mutedColor} style={{ marginLeft: 8 }} />
          </View>
        </View>
      </View>

      {/* Premium Progress bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBg, { backgroundColor: isDark ? '#374151' : '#e5e7eb' }]}>
          <Svg width={`${Math.min(percentage, 100)}%`} height={6}>
            <Rect x="0" y="0" width="100%" height={6} rx={3} fill={`url(#progressGrad-${name})`} />
          </Svg>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 18,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  info: {
    gap: 4,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  transactions: {
    fontSize: 12,
    fontWeight: '500',
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: 6,
  },
  rightBottom: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amount: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  percentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  percentText: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressContainer: {
    marginTop: 2,
  },
  progressBg: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
});

export default CategoryCard;

