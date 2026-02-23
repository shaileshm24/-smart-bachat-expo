import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Portal, Modal } from "react-native-paper";
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle } from "react-native-svg";
import { Plus, Calendar, Target, TrendingUp, Sparkles } from "lucide-react-native";
import { useTheme } from "../contexts/ThemeContext";
import { SavingsGoalCard, PremiumNudgeCard, GlassmorphicCard } from "./ui/premium";

export function Goals() {
  const { colors, isDark } = useTheme();
  const [goals, setGoals] = useState([
    {
      id: 1,
      name: "Emergency Fund",
      target: 100000,
      current: 45000,
      deadline: "Dec 2025",
      category: "Safety Net",
      icon: "🛡️",
      aiPrediction: "On track to complete by Nov 30",
      suggestedMonthly: 5000,
    },
    {
      id: 2,
      name: "Vacation to Goa",
      target: 50000,
      current: 28000,
      deadline: "Jan 2026",
      category: "Travel",
      icon: "✈️",
      aiPrediction: "Need ₹3,500/month to achieve goal",
      suggestedMonthly: 3500,
    },
    {
      id: 3,
      name: "New Laptop",
      target: 80000,
      current: 52000,
      deadline: "Feb 2026",
      category: "Electronics",
      icon: "💻",
      aiPrediction: "Achievable with current savings rate",
      suggestedMonthly: 4000,
    },
    {
      id: 4,
      name: "Wedding Gift Fund",
      target: 25000,
      current: 10000,
      deadline: "Mar 2026",
      category: "Personal",
      icon: "💝",
      aiPrediction: "On track - 3 months ahead of schedule",
      suggestedMonthly: 2000,
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [newGoalDeadline, setNewGoalDeadline] = useState("");

  // Calculate totals
  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);
  const overallProgress = Math.round((totalSaved / totalTarget) * 100);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background, paddingBottom: 20 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Premium Hero Summary Card */}
      <View style={styles.heroCard}>
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="goalsHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={isDark ? '#1e3a5f' : '#2e7d32'} />
              <Stop offset="50%" stopColor={isDark ? '#0d47a1' : '#1b5e20'} />
              <Stop offset="100%" stopColor={isDark ? '#1a237e' : '#004d40'} />
            </LinearGradient>
            <RadialGradient id="goalsGlow1" cx="20%" cy="30%" r="50%">
              <Stop offset="0%" stopColor="#fbbf24" stopOpacity={0.35} />
              <Stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
            </RadialGradient>
            <RadialGradient id="goalsGlow2" cx="85%" cy="80%" r="40%">
              <Stop offset="0%" stopColor="#22c55e" stopOpacity={0.25} />
              <Stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#goalsHeroGrad)" />
          <Circle cx="20%" cy="30%" r="60" fill="url(#goalsGlow1)" />
          <Circle cx="85%" cy="80%" r="50" fill="url(#goalsGlow2)" />
        </Svg>

        <View style={styles.heroContent}>
          <View style={styles.heroBadge}>
            <Target size={14} color="#fbbf24" />
            <Text style={styles.heroBadgeText}>Total Savings</Text>
          </View>
          <Text style={styles.heroAmount}>₹{totalSaved.toLocaleString('en-IN')}</Text>
          <Text style={styles.heroMeta}>of ₹{totalTarget.toLocaleString('en-IN')} target</Text>
          <View style={styles.heroProgressContainer}>
            <View style={[styles.heroProgress, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Svg width={`${overallProgress}%`} height={8}>
                <Defs>
                  <LinearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <Stop offset="0%" stopColor="#fbbf24" />
                    <Stop offset="100%" stopColor="#22c55e" />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100%" height={8} rx={4} fill="url(#progressGrad)" />
              </Svg>
            </View>
          </View>
          <View style={styles.heroStatsRow}>
            <View style={styles.heroStat}>
              <TrendingUp size={14} color="#4ade80" />
              <Text style={styles.heroStatText}>{overallProgress}% achieved</Text>
            </View>
            <View style={styles.heroStat}>
              <Sparkles size={14} color="#fbbf24" />
              <Text style={styles.heroStatText}>{goals.length} active goals</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Premium Add Goal Button */}
      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <GlassmorphicCard isDark={isDark} variant="elevated">
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={[styles.addIconCircle, { backgroundColor: isDark ? 'rgba(34,197,94,0.15)' : 'rgba(46,125,50,0.1)' }]}>
              <Plus size={22} color={colors.primary} />
            </View>
            <View style={styles.addTextContainer}>
              <Text style={[styles.addButtonText, { color: colors.text }]}>Create New Goal</Text>
              <Text style={[styles.addButtonSubtext, { color: colors.textMuted }]}>Set a savings target with AI guidance</Text>
            </View>
          </TouchableOpacity>
        </GlassmorphicCard>
      </View>

      {/* Goals List - Premium Cards */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Goals</Text>

        {goals.map((goal) => (
          <SavingsGoalCard
            key={goal.id}
            title={`${goal.icon} ${goal.name}`}
            currentAmount={goal.current}
            targetAmount={goal.target}
            aiSuggestion={goal.aiPrediction}
            isDark={isDark}
          />
        ))}
      </View>

      {/* Premium AI Tip */}
      <View style={{ paddingHorizontal: 16, marginTop: 8, marginBottom: 20 }}>
        <PremiumNudgeCard
          title="Smart Savings Tip"
          message="Based on your spending, you can save ₹3,200 more this month by reducing dining out."
          isDark={isDark}
        />
      </View>

      {/* Add Goal Modal */}
      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={[styles.modalContainer, { backgroundColor: colors.cardBackground }]}
        >
          <Text style={[styles.modalTitle, { color: colors.text }]}>Create New Goal</Text>
          <TextInput
            placeholder="Goal Name"
            placeholderTextColor={colors.textMuted}
            value={newGoalName}
            onChangeText={setNewGoalName}
            style={[styles.input, { backgroundColor: isDark ? '#374151' : '#f9fafb', color: colors.text }]}
          />
          <TextInput
            placeholder="Target Amount (₹)"
            placeholderTextColor={colors.textMuted}
            value={newGoalTarget}
            onChangeText={setNewGoalTarget}
            keyboardType="numeric"
            style={[styles.input, { backgroundColor: isDark ? '#374151' : '#f9fafb', color: colors.text }]}
          />
          <TextInput
            placeholder="Target Date (e.g., Dec 2025)"
            placeholderTextColor={colors.textMuted}
            value={newGoalDeadline}
            onChangeText={setNewGoalDeadline}
            style={[styles.input, { backgroundColor: isDark ? '#374151' : '#f9fafb', color: colors.text }]}
          />
          <TouchableOpacity
            style={[styles.createButton, { backgroundColor: colors.primary }]}
            onPress={() => {
              setGoals([
                ...goals,
                {
                  id: goals.length + 1,
                  name: newGoalName,
                  target: Number(newGoalTarget),
                  current: 0,
                  deadline: newGoalDeadline,
                  category: "General",
                  icon: "🎯",
                  aiPrediction: "",
                  suggestedMonthly: 0,
                },
              ]);
              setModalVisible(false);
              setNewGoalName("");
              setNewGoalTarget("");
              setNewGoalDeadline("");
            }}
          >
            <Text style={styles.createButtonText}>Create Goal</Text>
          </TouchableOpacity>
        </Modal>
      </Portal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  /* Hero Summary */
  heroCard: {
    margin: 16,
    padding: 28,
    borderRadius: 24,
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
  heroBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    marginBottom: 12,
  },
  heroBadgeText: { color: '#fbbf24', fontSize: 12, fontWeight: '600' as const },
  heroAmount: { color: "#fff", fontSize: 42, fontWeight: "800" as const },
  heroMeta: { color: "rgba(255,255,255,0.85)", fontSize: 14, marginTop: 4, marginBottom: 16 },
  heroProgressContainer: { width: '100%', marginBottom: 16 },
  heroProgress: { width: "100%", height: 8, borderRadius: 4, overflow: 'hidden' as const },
  heroStatsRow: {
    flexDirection: 'row' as const,
    gap: 20,
  },
  heroStat: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 6,
  },
  heroStatText: { color: '#fff', fontSize: 13, fontWeight: '500' as const },

  /* Add Button */
  addButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    padding: 4,
  },
  addIconCircle: { width: 50, height: 50, borderRadius: 25, alignItems: 'center' as const, justifyContent: 'center' as const },
  addTextContainer: { marginLeft: 14, flex: 1 },
  addButtonText: { fontSize: 16, fontWeight: "600" as const },
  addButtonSubtext: { fontSize: 12, marginTop: 2 },

  /* Section */
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 12 },

  /* Goals Card */
  goalsCard: {
    borderRadius: 20,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  goalRow: { flexDirection: "row", padding: 16 },
  goalIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(26,115,232,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  goalEmoji: { fontSize: 22 },
  goalInfo: { flex: 1 },
  goalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  goalTitle: { fontSize: 14, fontWeight: "600" },
  goalPercent: { fontSize: 14, fontWeight: "700" },
  goalBar: { height: 4, borderRadius: 2, marginBottom: 8 },
  goalBarFill: { height: 4, borderRadius: 2 },
  goalMeta: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  goalAmount: { fontSize: 12 },
  goalDeadline: { flexDirection: "row", alignItems: "center", gap: 4 },
  goalDeadlineText: { fontSize: 11 },

  /* Tip Card */
  tipCard: {
    padding: 14,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  tipIcon: { fontSize: 20 },
  tipText: { flex: 1, fontSize: 13, lineHeight: 18 },

  /* Modal */
  modalContainer: {
    padding: 24,
    marginHorizontal: 20,
    borderRadius: 24,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 20 },
  input: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    fontSize: 15,
  },
  createButton: {
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 8,
  },
  createButtonText: { color: "#fff", fontSize: 15, fontWeight: "600" },
});
