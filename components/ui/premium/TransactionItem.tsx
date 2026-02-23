import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TrendingUp, TrendingDown } from 'lucide-react-native';

interface TransactionItemProps {
  merchant: string;
  category: string;
  amount: number;
  date: string;
  direction: 'CREDIT' | 'DEBIT';
  categoryIcon?: string;
  onPress?: () => void;
  isDark?: boolean;
  isLast?: boolean;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  merchant,
  category,
  amount,
  date,
  direction,
  categoryIcon = '💳',
  onPress,
  isDark = false,
  isLast = false,
}) => {
  const isCredit = direction === 'CREDIT';
  const amountColor = isCredit 
    ? (isDark ? '#4ade80' : '#22c55e')
    : (isDark ? '#94a3b8' : '#1e293b');
  
  const textColor = isDark ? '#f1f5f9' : '#1e293b';
  const mutedColor = isDark ? '#64748b' : '#94a3b8';
  const borderColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
  
  const iconBgColor = isCredit
    ? (isDark ? 'rgba(74,222,128,0.15)' : 'rgba(34,197,94,0.1)')
    : (isDark ? 'rgba(148,163,184,0.15)' : 'rgba(148,163,184,0.1)');

  return (
    <TouchableOpacity
      style={[
        styles.container,
        !isLast && { borderBottomWidth: 1, borderBottomColor: borderColor }
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
        <Text style={styles.categoryIcon}>{categoryIcon}</Text>
      </View>

      <View style={styles.info}>
        <Text style={[styles.merchant, { color: textColor }]} numberOfLines={1}>
          {merchant}
        </Text>
        <Text style={[styles.meta, { color: mutedColor }]}>
          {category} • {date}
        </Text>
      </View>

      <View style={styles.amountSection}>
        <Text style={[styles.amount, { color: amountColor }]}>
          {isCredit ? '+' : '-'}₹{amount.toLocaleString('en-IN')}
        </Text>
        {isCredit ? (
          <TrendingUp size={14} color={amountColor} style={styles.trendIcon} />
        ) : (
          <TrendingDown size={14} color={mutedColor} style={styles.trendIcon} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryIcon: {
    fontSize: 20,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  merchant: {
    fontSize: 15,
    fontWeight: '500',
  },
  meta: {
    fontSize: 12,
  },
  amountSection: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 4,
  },
  amount: {
    fontSize: 15,
    fontWeight: '600',
  },
  trendIcon: {
    marginTop: 2,
  },
});

export default TransactionItem;

