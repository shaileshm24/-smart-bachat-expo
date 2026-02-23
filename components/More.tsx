import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch as RNSwitch,
  StyleSheet,
} from "react-native";
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle, Polygon } from "react-native-svg";
import { ScreensDemo } from "./ScreensDemo";
import {
  BarChart3,
  Shield,
  Bell,
  Settings,
  ChevronRight,
  Sun,
  Moon,
  Smartphone,
  Award,
  Flame,
  Trophy,
  Star,
  Sparkles,
} from "lucide-react-native";
import { useTheme, ThemeMode } from "../contexts/ThemeContext";
import { GlassmorphicCard, GamificationBadge, PremiumNudgeCard } from "./ui/premium";

export function More() {
  const [showScreensDemo, setShowScreensDemo] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const { colors, isDark, themeMode, setThemeMode } = useTheme();

  if (showScreensDemo) {
    return <ScreensDemo onBack={() => setShowScreensDemo(false)} />;
  }

  const themeOptions: { mode: ThemeMode; label: string; icon: typeof Sun }[] = [
    { mode: 'light', label: 'Light', icon: Sun },
    { mode: 'dark', label: 'Dark', icon: Moon },
    { mode: 'system', label: 'System', icon: Smartphone },
  ];

  const badges = [
    { name: "Early Bird", icon: "🌅", earned: true },
    { name: "Budget Master", icon: "📊", earned: true },
    { name: "Goal Crusher", icon: "🎯", earned: true },
    { name: "Smart Spender", icon: "💰", earned: true },
    { name: "Streak Master", icon: "🔥", earned: true },
    { name: "Financial Guru", icon: "🧠", earned: false },
    { name: "Diamond Saver", icon: "💎", earned: false },
    { name: "Investment Pro", icon: "📈", earned: false },
  ];

  const profiles = [
    { name: "Personal", icon: "👤", balance: "₹45,280", active: true, color: "#2e7d32" },
    { name: "Joint Account", icon: "👥", balance: "₹1,28,500", active: false, color: "#034a67" },
    { name: "Business", icon: "💼", balance: "₹3,42,150", active: false, color: "#f1c40f" },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Premium Profile Hero */}
      <View style={styles.heroCard}>
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="profileHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={isDark ? '#1e3a5f' : '#2e7d32'} />
              <Stop offset="50%" stopColor={isDark ? '#0d47a1' : '#1b5e20'} />
              <Stop offset="100%" stopColor={isDark ? '#1a237e' : '#004d40'} />
            </LinearGradient>
            <RadialGradient id="profileGlow1" cx="15%" cy="25%" r="45%">
              <Stop offset="0%" stopColor="#fbbf24" stopOpacity={0.4} />
              <Stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
            </RadialGradient>
            <RadialGradient id="profileGlow2" cx="90%" cy="85%" r="35%">
              <Stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
              <Stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#profileHeroGrad)" />
          <Circle cx="15%" cy="25%" r="55" fill="url(#profileGlow1)" />
          <Circle cx="90%" cy="85%" r="45" fill="url(#profileGlow2)" />
          {/* Abstract shapes */}
          <Circle cx="85%" cy="20%" r="30" fill="rgba(255,255,255,0.05)" />
          <Polygon points="20,160 40,140 60,160" fill="rgba(255,255,255,0.03)" />
        </Svg>

        <View style={styles.heroContent}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👤</Text>
            <View style={styles.avatarBadge}>
              <Sparkles size={10} color="#fbbf24" />
            </View>
          </View>
          <Text style={styles.heroName}>Rahul Sharma</Text>
          <Text style={styles.heroEmail}>rahul.sharma@email.com</Text>
          <View style={styles.premiumBadge}>
            <Award size={12} color="#fbbf24" />
            <Text style={styles.premiumBadgeText}>Premium Member</Text>
          </View>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <View style={styles.statIconCircle}>
                <Flame size={16} color="#f97316" />
              </View>
              <Text style={styles.heroStatValue}>12</Text>
              <Text style={styles.heroStatLabel}>Day Streak</Text>
            </View>
            <View style={[styles.heroDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
            <View style={styles.heroStat}>
              <View style={styles.statIconCircle}>
                <Trophy size={16} color="#fbbf24" />
              </View>
              <Text style={styles.heroStatValue}>8</Text>
              <Text style={styles.heroStatLabel}>Level</Text>
            </View>
            <View style={[styles.heroDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
            <View style={styles.heroStat}>
              <View style={styles.statIconCircle}>
                <Star size={16} color="#a855f7" />
              </View>
              <Text style={styles.heroStatValue}>5</Text>
              <Text style={styles.heroStatLabel}>Badges</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Profiles - Premium Cards */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Profiles</Text>
        <GlassmorphicCard isDark={isDark} variant="elevated">
          {profiles.map((profile, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.listRow, idx < profiles.length - 1 && { borderBottomWidth: 1, borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }]}
            >
              <View style={[styles.listIcon, { backgroundColor: `${profile.color}20` }]}>
                <Text style={styles.listEmoji}>{profile.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Text style={[styles.listTitle, { color: colors.text }]}>{profile.name}</Text>
                  {profile.active && (
                    <View style={styles.activeTag}>
                      <Text style={styles.activeTagText}>Active</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.listSubtitle, { color: colors.textMuted }]}>{profile.balance}</Text>
              </View>
              <ChevronRight size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </GlassmorphicCard>
      </View>

      {/* Premium Achievements - Using GamificationBadge */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Badges</Text>
          <TouchableOpacity>
            <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgesScroll}>
          {badges.slice(0, 5).map((badge, idx) => (
            <GamificationBadge
              key={idx}
              title={badge.name}
              icon={badge.icon}
              color={badge.earned ? '#fbbf24' : '#6b7280'}
              isDark={isDark}
            />
          ))}
          <View style={[styles.moreBadgeCard, { backgroundColor: isDark ? '#1e293b' : '#f8fafc' }]}>
            <Text style={[styles.moreBadgeText, { color: colors.textMuted }]}>+3</Text>
            <Text style={[styles.moreBadgeLabel, { color: colors.textMuted }]}>more</Text>
          </View>
        </ScrollView>
      </View>

      {/* Settings - Premium Card */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
        <GlassmorphicCard isDark={isDark} variant="elevated">
          {/* Theme */}
          <View style={[styles.listRow, { borderBottomWidth: 1, borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }]}>
            <View style={[styles.listIcon, { backgroundColor: isDark ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.1)' }]}>
              {isDark ? <Moon size={18} color="#a855f7" /> : <Sun size={18} color="#8b5cf6" />}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Appearance</Text>
            </View>
          </View>
          <View style={styles.themeToggleRow}>
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = themeMode === option.mode;
              return (
                <TouchableOpacity
                  key={option.mode}
                  style={[
                    styles.themeOption,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'),
                      borderWidth: isSelected ? 0 : 1,
                      borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                    }
                  ]}
                  onPress={() => setThemeMode(option.mode)}
                >
                  <Icon size={14} color={isSelected ? '#fff' : colors.textMuted} />
                  <Text style={[styles.themeOptionText, { color: isSelected ? '#fff' : colors.textMuted }]}>{option.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Notifications */}
          <View style={[styles.listRow, { borderBottomWidth: 1, borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }]}>
            <View style={[styles.listIcon, { backgroundColor: isDark ? 'rgba(251,191,36,0.15)' : 'rgba(251,191,36,0.1)' }]}>
              <Bell size={18} color="#fbbf24" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Notifications</Text>
            </View>
            <RNSwitch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              trackColor={{ false: isDark ? '#374151' : '#e5e7eb', true: colors.primary }}
              thumbColor="#fff"
            />
          </View>

          {/* Reports */}
          <TouchableOpacity style={[styles.listRow, { borderBottomWidth: 1, borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }]}>
            <View style={[styles.listIcon, { backgroundColor: isDark ? 'rgba(59,130,246,0.15)' : 'rgba(59,130,246,0.1)' }]}>
              <BarChart3 size={18} color="#3b82f6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Monthly Report</Text>
            </View>
            <ChevronRight size={18} color={colors.textMuted} />
          </TouchableOpacity>

          {/* Privacy */}
          <TouchableOpacity style={[styles.listRow, { borderBottomWidth: 1, borderBottomColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }]}>
            <View style={[styles.listIcon, { backgroundColor: isDark ? 'rgba(34,197,94,0.15)' : 'rgba(34,197,94,0.1)' }]}>
              <Shield size={18} color="#22c55e" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Privacy</Text>
            </View>
            <ChevronRight size={18} color={colors.textMuted} />
          </TouchableOpacity>

          {/* App Settings */}
          <TouchableOpacity style={styles.listRow}>
            <View style={[styles.listIcon, { backgroundColor: isDark ? 'rgba(107,114,128,0.15)' : 'rgba(107,114,128,0.1)' }]}>
              <Settings size={18} color="#6b7280" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.listTitle, { color: colors.text }]}>App Settings</Text>
            </View>
            <ChevronRight size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </GlassmorphicCard>
      </View>

      {/* Premium Privacy Tip */}
      <View style={styles.section}>
        <PremiumNudgeCard
          title="Privacy First"
          message="Your data is processed locally on your device. We never share your financial data."
          isDark={isDark}
        />
      </View>

      {/* Premium App Info Footer */}
      <View style={styles.footer}>
        <View style={styles.footerBrand}>
          <Sparkles size={16} color={colors.primary} />
          <Text style={[styles.footerBrandText, { color: colors.text }]}>SmartBachat</Text>
        </View>
        <Text style={[styles.footerVersion, { color: colors.textMuted }]}>Version 1.0.0</Text>
        <View style={styles.footerLinks}>
          <TouchableOpacity style={styles.footerLinkButton}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>Privacy</Text>
          </TouchableOpacity>
          <View style={[styles.footerDot, { backgroundColor: colors.textMuted }]} />
          <TouchableOpacity style={styles.footerLinkButton}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>Terms</Text>
          </TouchableOpacity>
          <View style={[styles.footerDot, { backgroundColor: colors.textMuted }]} />
          <TouchableOpacity style={styles.footerLinkButton}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>Support</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  section: { paddingHorizontal: 16, marginBottom: 20 },
  sectionHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 12
  },

  /* Hero Profile Card */
  heroCard: {
    margin: 16,
    padding: 28,
    borderRadius: 28,
    overflow: 'hidden' as const,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  heroContent: {
    alignItems: 'center' as const,
    zIndex: 1,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 14,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarEmoji: { fontSize: 36 },
  avatarBadge: {
    position: 'absolute' as const,
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(251,191,36,0.3)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 2,
    borderColor: '#fff',
  },
  heroName: { fontSize: 24, fontWeight: '700' as const, color: '#fff', marginBottom: 4 },
  heroEmail: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginBottom: 12 },
  premiumBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: 'rgba(251,191,36,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    marginBottom: 20,
  },
  premiumBadgeText: { color: '#fbbf24', fontSize: 12, fontWeight: '600' as const },
  heroStats: { flexDirection: 'row' as const, alignItems: 'center' as const },
  heroStat: { alignItems: 'center' as const, paddingHorizontal: 14 },
  statIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 6,
  },
  heroStatValue: { fontSize: 18, fontWeight: '700' as const, color: '#fff' },
  heroStatLabel: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  heroDivider: { width: 1, height: 50 },

  /* Section Title */
  sectionTitle: { fontSize: 16, fontWeight: '600' as const },
  viewAllText: { fontSize: 13, fontWeight: '500' as const },

  /* List Row */
  listRow: { flexDirection: 'row' as const, alignItems: 'center' as const, padding: 14 },
  listIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center' as const, justifyContent: 'center' as const, marginRight: 14 },
  listEmoji: { fontSize: 20 },
  listTitle: { fontSize: 15, fontWeight: '500' as const },
  listSubtitle: { fontSize: 13, marginTop: 2 },
  activeTag: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginLeft: 8,
  },
  activeTagText: { color: '#22c55e', fontSize: 10, fontWeight: '600' as const },

  /* Badges Scroll */
  badgesScroll: { marginHorizontal: -16, paddingHorizontal: 16 },
  moreBadgeCard: {
    width: 70,
    height: 90,
    borderRadius: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  moreBadgeText: { fontSize: 18, fontWeight: '700' as const },
  moreBadgeLabel: { fontSize: 11, marginTop: 2 },

  /* Theme Toggle */
  themeToggleRow: { flexDirection: 'row' as const, paddingHorizontal: 14, paddingBottom: 14, gap: 8 },
  themeOption: {
    flex: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  themeOptionText: { fontSize: 12, fontWeight: '600' as const },

  /* Footer */
  footer: { alignItems: 'center' as const, paddingVertical: 28, paddingBottom: 40 },
  footerBrand: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 6, marginBottom: 4 },
  footerBrandText: { fontSize: 16, fontWeight: '600' as const },
  footerVersion: { fontSize: 12, marginBottom: 12 },
  footerLinks: { flexDirection: 'row' as const, alignItems: 'center' as const },
  footerLinkButton: { paddingHorizontal: 12, paddingVertical: 6 },
  footerLink: { fontSize: 13, fontWeight: '500' as const },
  footerDot: { width: 4, height: 4, borderRadius: 2 },
});
