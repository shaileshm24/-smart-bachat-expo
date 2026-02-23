import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Polygon, G } from 'react-native-svg';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;
const CARD_HEIGHT = 180;

interface BankAccountCardProps {
  bankName: string;
  accountNumber: string;
  balance: number;
  variant?: 'emerald' | 'purple' | 'blue' | 'gold';
  isDark?: boolean;
  onPress?: () => void;
}

const cardThemes = {
  emerald: {
    gradient: ['#0d3320', '#1a5d3a', '#2e7d52'],
    glow: '#4ade80',
    accent: '#ffd54f',
  },
  purple: {
    gradient: ['#2d1b4e', '#4c3575', '#6b4f9a'],
    glow: '#a78bfa',
    accent: '#f0abfc',
  },
  blue: {
    gradient: ['#0c2d48', '#1a4d6e', '#2e6d92'],
    glow: '#60a5fa',
    accent: '#38bdf8',
  },
  gold: {
    gradient: ['#3d2e0a', '#5c4a1a', '#7a6428'],
    glow: '#fbbf24',
    accent: '#fde68a',
  },
};

export const BankAccountCard: React.FC<BankAccountCardProps> = ({
  bankName,
  accountNumber,
  balance,
  variant = 'emerald',
  isDark = false,
  onPress,
}) => {
  const theme = cardThemes[variant];
  const maskedAccount = `•••• •••• ${accountNumber.slice(-4)}`;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Card Background with Gradient */}
      <Svg width={CARD_WIDTH} height={CARD_HEIGHT} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={`cardGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={theme.gradient[0]} />
            <Stop offset="50%" stopColor={theme.gradient[1]} />
            <Stop offset="100%" stopColor={theme.gradient[2]} />
          </LinearGradient>
          <RadialGradient id={`glow-${variant}`} cx="90%" cy="20%" r="60%">
            <Stop offset="0%" stopColor={theme.glow} stopOpacity={0.25} />
            <Stop offset="100%" stopColor={theme.glow} stopOpacity={0} />
          </RadialGradient>
          <LinearGradient id={`shine-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#ffffff" stopOpacity={0.15} />
            <Stop offset="50%" stopColor="#ffffff" stopOpacity={0.05} />
            <Stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </LinearGradient>
        </Defs>
        
        {/* Base gradient */}
        <Rect x="0" y="0" width={CARD_WIDTH} height={CARD_HEIGHT} rx={16} fill={`url(#cardGrad-${variant})`} />
        
        {/* Glow effect */}
        <Circle cx={CARD_WIDTH * 0.85} cy={CARD_HEIGHT * 0.25} r={80} fill={`url(#glow-${variant})`} />
        
        {/* Abstract shapes */}
        <G opacity={0.12}>
          <Circle cx={CARD_WIDTH * 0.1} cy={CARD_HEIGHT * 0.8} r={60} fill="#ffffff" />
          <Circle cx={CARD_WIDTH * 0.75} cy={CARD_HEIGHT * 0.9} r={40} fill="#ffffff" />
          <Polygon 
            points={`${CARD_WIDTH * 0.6},20 ${CARD_WIDTH * 0.7},60 ${CARD_WIDTH * 0.5},60`} 
            fill="#ffffff" 
          />
        </G>
        
        {/* Top shine reflection */}
        <Rect x="0" y="0" width={CARD_WIDTH} height={60} rx={16} fill={`url(#shine-${variant})`} />
      </Svg>

      {/* Card Content */}
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.bankName}>{bankName}</Text>
          <View style={[styles.chip, { backgroundColor: theme.accent }]} />
        </View>
        
        <View style={styles.balanceSection}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balance}>₹{balance.toLocaleString('en-IN')}</Text>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.accountNumber}>{maskedAccount}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  chip: {
    width: 36,
    height: 28,
    borderRadius: 4,
    opacity: 0.9,
  },
  balanceSection: {
    marginTop: 8,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '500',
  },
  balance: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accountNumber: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 2,
  },
});

export default BankAccountCard;

