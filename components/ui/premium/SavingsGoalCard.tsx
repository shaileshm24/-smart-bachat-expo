import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Path, G } from 'react-native-svg';
import { Sparkles, Target, ChevronRight, Calendar, TrendingUp } from 'lucide-react-native';

interface SavingsGoalCardProps {
  title: string;
  currentAmount: number;
  targetAmount: number;
  deadline?: string;
  aiSuggestion?: string;
  onPress?: () => void;
  isDark?: boolean;
}

export const SavingsGoalCard: React.FC<SavingsGoalCardProps> = ({
  title,
  currentAmount,
  targetAmount,
  deadline,
  aiSuggestion,
  onPress,
  isDark = false,
}) => {
  const progress = Math.min((currentAmount / targetAmount) * 100, 100);
  const progressColor = isDark ? '#4ade80' : '#22c55e';
  const bgColor = isDark ? '#1e293b' : '#ffffff';
  const borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)';
  const textColor = isDark ? '#f1f5f9' : '#1e293b';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';
  const remaining = targetAmount - currentAmount;

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: bgColor, borderColor }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Premium Background Effects */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          {/* Main gradient overlay */}
          <LinearGradient id="goalGradBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={progressColor} stopOpacity={isDark ? 0.1 : 0.06} />
            <Stop offset="100%" stopColor={progressColor} stopOpacity={0} />
          </LinearGradient>

          {/* Corner glow */}
          <RadialGradient id="goalGlow" cx="90%" cy="10%" r="50%">
            <Stop offset="0%" stopColor={progressColor} stopOpacity={isDark ? 0.2 : 0.15} />
            <Stop offset="100%" stopColor={progressColor} stopOpacity={0} />
          </RadialGradient>

          {/* Progress gradient */}
          <LinearGradient id="goalProgressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={isDark ? '#16a34a' : '#22c55e'} />
            <Stop offset="50%" stopColor={isDark ? '#22c55e' : '#4ade80'} />
            <Stop offset="100%" stopColor={isDark ? '#4ade80' : '#86efac'} />
          </LinearGradient>
        </Defs>

        {/* Background gradient */}
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#goalGradBg)" />

        {/* Corner glow */}
        <Circle cx="95%" cy="10%" r="70" fill="url(#goalGlow)" />

        {/* Decorative elements */}
        <Circle cx="5%" cy="90%" r="30" fill={progressColor} opacity={isDark ? 0.05 : 0.03} />
        <Circle cx="85%" cy="85%" r="20" fill={progressColor} opacity={isDark ? 0.06 : 0.04} />

        {/* Subtle pattern lines */}
        <G opacity={isDark ? 0.03 : 0.02}>
          <Path d="M0,50 Q100,30 200,50" stroke={progressColor} strokeWidth={2} fill="none" />
          <Path d="M0,100 Q150,80 300,100" stroke={progressColor} strokeWidth={2} fill="none" />
        </G>
      </Svg>

      {/* Header Row */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={[styles.iconBg, { backgroundColor: isDark ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.12)', borderColor: `${progressColor}30` }]}>
            <Target size={20} color={progressColor} />
          </View>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: textColor }]}>{title}</Text>
            {deadline && (
              <View style={styles.deadlineRow}>
                <Calendar size={11} color={mutedColor} />
                <Text style={[styles.deadlineText, { color: mutedColor }]}>{deadline}</Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.headerRight}>
          <View style={[styles.percentBadge, { backgroundColor: progressColor }]}>
            <TrendingUp size={12} color="#fff" />
            <Text style={styles.percentText}>{Math.round(progress)}%</Text>
          </View>
          <ChevronRight size={18} color={mutedColor} style={{ marginTop: 8 }} />
        </View>
      </View>

      {/* Premium Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBg, { backgroundColor: isDark ? '#374151' : '#e5e7eb' }]}>
          <Svg width={`${progress}%`} height={10}>
            <Rect x="0" y="0" width="100%" height={10} rx={5} fill="url(#goalProgressGrad)" />
          </Svg>
          {/* Progress indicator dot */}
          {progress > 5 && (
            <View style={[styles.progressDot, { left: `${Math.min(progress, 97)}%`, backgroundColor: '#fff', borderColor: progressColor }]} />
          )}
        </View>
      </View>

      {/* Amounts Row */}
      <View style={styles.amountsRow}>
        <View style={styles.amountItem}>
          <Text style={[styles.amountLabel, { color: mutedColor }]}>Saved</Text>
          <Text style={[styles.currentAmount, { color: progressColor }]}>
            ₹{currentAmount.toLocaleString('en-IN')}
          </Text>
        </View>
        <View style={[styles.amountDivider, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }]} />
        <View style={styles.amountItem}>
          <Text style={[styles.amountLabel, { color: mutedColor }]}>Remaining</Text>
          <Text style={[styles.remainingAmount, { color: textColor }]}>
            ₹{remaining.toLocaleString('en-IN')}
          </Text>
        </View>
        <View style={[styles.amountDivider, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }]} />
        <View style={styles.amountItem}>
          <Text style={[styles.amountLabel, { color: mutedColor }]}>Target</Text>
          <Text style={[styles.targetAmount, { color: textColor }]}>
            ₹{targetAmount.toLocaleString('en-IN')}
          </Text>
        </View>
      </View>

      {/* AI Suggestion Badge */}
      {aiSuggestion && (
        <View style={[styles.aiSuggestion, { backgroundColor: isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(251, 191, 36, 0.12)', borderColor: isDark ? 'rgba(251, 191, 36, 0.25)' : 'rgba(251, 191, 36, 0.2)' }]}>
          <View style={styles.aiIconBg}>
            <Sparkles size={12} color="#fbbf24" />
          </View>
          <Text style={[styles.aiText, { color: isDark ? '#fde68a' : '#92400e' }]} numberOfLines={1}>
            {aiSuggestion}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  titleContainer: {
    flex: 1,
    gap: 4,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  deadlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deadlineText: {
    fontSize: 12,
    fontWeight: '500',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  percentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  percentText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBg: {
    height: 10,
    borderRadius: 5,
    overflow: 'visible',
    position: 'relative',
  },
  progressDot: {
    position: 'absolute',
    top: -3,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
    marginLeft: -8,
  },
  amountsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  amountItem: {
    flex: 1,
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  amountDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 8,
  },
  currentAmount: {
    fontSize: 16,
    fontWeight: '800',
  },
  remainingAmount: {
    fontSize: 15,
    fontWeight: '700',
  },
  targetAmount: {
    fontSize: 15,
    fontWeight: '700',
  },
  aiSuggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    alignSelf: 'stretch',
  },
  aiIconBg: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiText: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
});

export default SavingsGoalCard;

