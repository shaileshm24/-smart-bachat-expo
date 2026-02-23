import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Ellipse, G } from 'react-native-svg';
import { Bell, Search, User } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface HeroBalanceCardProps {
  balance: number;
  accountCount: number;
  lastSynced?: string;
  userName?: string;
  isDark?: boolean;
  onProfilePress?: () => void;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
}

export const HeroBalanceCard: React.FC<HeroBalanceCardProps> = ({
  balance,
  accountCount,
  lastSynced,
  userName = 'User',
  isDark = false,
  onProfilePress,
  onSearchPress,
  onNotificationPress,
}) => {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const gradientColors = isDark
    ? { start: '#0d2818', mid: '#134e2a', end: '#1a5d3a', glow: '#4a7c59' }
    : { start: '#1a5d1a', mid: '#2e7d32', end: '#43a047', glow: '#ffd54f' };

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={gradientColors.start} />
            <Stop offset="50%" stopColor={gradientColors.mid} />
            <Stop offset="100%" stopColor={gradientColors.end} />
          </LinearGradient>
          <RadialGradient id="heroGlow" cx="85%" cy="40%" r="50%">
            <Stop offset="0%" stopColor={gradientColors.glow} stopOpacity={isDark ? 0.2 : 0.35} />
            <Stop offset="100%" stopColor={gradientColors.glow} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="balanceGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#ffffff" stopOpacity={0.08} />
            <Stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGrad)" />
        <Ellipse cx="90%" cy="35%" rx="100" ry="80" fill="url(#heroGlow)" />
        
        {/* Abstract decorative shapes */}
        <G opacity={0.1}>
          <Circle cx="10%" cy="80%" r="50" fill="#ffffff" />
          <Circle cx="95%" cy="90%" r="30" fill="#ffffff" />
          <Ellipse cx="50%" cy="100%" rx="200" ry="50" fill="#ffffff" />
        </G>
        
        {/* Balance glow effect */}
        <Ellipse cx="50%" cy="55%" rx="120" ry="60" fill="url(#balanceGlow)" />
      </Svg>

      {/* Content */}
      <View style={styles.content}>
        {/* Top Row: Greeting + Actions */}
        <View style={styles.topRow}>
          <View style={styles.greetingSection}>
            <TouchableOpacity style={styles.avatar} onPress={onProfilePress} activeOpacity={0.8}>
              <User size={20} color="#ffffff" />
            </TouchableOpacity>
            <View>
              <Text style={styles.greeting}>{greeting()}</Text>
              <Text style={styles.userName}>{userName} 👋</Text>
            </View>
          </View>
          
          <View style={styles.actions}>
            <TouchableOpacity style={styles.iconButton} onPress={onSearchPress} activeOpacity={0.7}>
              <Search size={20} color="rgba(255,255,255,0.9)" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress} activeOpacity={0.7}>
              <Bell size={20} color="rgba(255,255,255,0.9)" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance Section */}
        <View style={styles.balanceSection}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balance}>₹{balance.toLocaleString('en-IN')}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.meta}>{accountCount} accounts linked</Text>
            {lastSynced && (
              <View style={styles.syncBadge}>
                <Text style={styles.syncText}>Synced {lastSynced}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    paddingTop: 8,
    paddingBottom: 28,
    overflow: 'hidden',
  },
  content: {
    paddingHorizontal: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greetingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  greeting: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '500',
  },
  userName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  balanceSection: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  balance: {
    color: '#ffffff',
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginVertical: 8,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  meta: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
  },
  syncBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  syncText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default HeroBalanceCard;

