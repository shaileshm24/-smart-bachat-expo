import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle } from 'react-native-svg';
import { Sparkles } from 'lucide-react-native';

interface PremiumNudgeCardProps {
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
  isDark?: boolean;
}

export const PremiumNudgeCard: React.FC<PremiumNudgeCardProps> = ({
  title,
  message,
  actionText = 'Learn More',
  onAction,
  isDark = false,
}) => {
  const bgColor = isDark ? 'rgba(251, 191, 36, 0.12)' : 'rgba(251, 191, 36, 0.15)';
  const borderColor = isDark ? 'rgba(251, 191, 36, 0.25)' : 'rgba(251, 191, 36, 0.4)';
  const textColor = isDark ? '#fde68a' : '#92400e';
  const subTextColor = isDark ? 'rgba(253, 230, 138, 0.8)' : '#a16207';

  return (
    <View style={[styles.container, { backgroundColor: bgColor, borderColor }]}>
      {/* Shimmer effect overlay */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#fbbf24" stopOpacity={0} />
            <Stop offset="50%" stopColor="#fbbf24" stopOpacity={isDark ? 0.08 : 0.15} />
            <Stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
          </LinearGradient>
          <RadialGradient id="glowNudge" cx="10%" cy="50%" r="30%">
            <Stop offset="0%" stopColor="#fbbf24" stopOpacity={0.3} />
            <Stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#shimmer)" />
        <Circle cx="8%" cy="50%" r="40" fill="url(#glowNudge)" />
      </Svg>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={[styles.iconBg, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(251, 191, 36, 0.3)' }]}>
            <Sparkles size={18} color="#fbbf24" />
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: textColor }]}>{title}</Text>
          <Text style={[styles.message, { color: subTextColor }]} numberOfLines={2}>
            {message}
          </Text>
        </View>

        {onAction && (
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(251, 191, 36, 0.25)' }]}
            onPress={onAction}
            activeOpacity={0.7}
          >
            <Text style={[styles.actionText, { color: textColor }]}>{actionText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginHorizontal: 16,
    marginVertical: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  message: {
    fontSize: 13,
    lineHeight: 18,
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default PremiumNudgeCard;

