import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, RefreshControl, TouchableOpacity } from "react-native";
import { TrendingUp, TrendingDown, Filter } from "lucide-react-native";
import { DashboardResponse, DashboardTransaction, bankApi } from "../services/api";
import { useTheme } from "../contexts/ThemeContext";

// Premium UI Components
import {
  HeroBalanceCard,
  PremiumNudgeCard,
  SavingsGoalCard,
  GamificationBadge,
  GlassmorphicCard,
  StatCard,
  TransactionItem,
} from "./ui/premium";

// Helper function to get category icon
const getCategoryIcon = (category: string): string => {
  const iconMap: { [key: string]: string } = {
    'FOOD': '🍔',
    'SHOPPING': '🛒',
    'TRANSPORT': '🚗',
    'UTILITIES': '💡',
    'INVESTMENT': '💰',
    'ENTERTAINMENT': '🎬',
    'HEALTHCARE': '🏥',
    'EDUCATION': '📚',
    'OTHER': '💳',
  };
  return iconMap[category] || '💳';
};

// Helper function to format date
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return `Today, ${date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
  } else {
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  }
};

// Cache dashboard data to prevent refetching on tab switches
let cachedDashboardData: DashboardResponse | null = null;
let lastFetchTime: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

export function Dashboard() {
  const [dashboardData, setDashboardData] = useState<DashboardResponse | null>(cachedDashboardData);
  const [loading, setLoading] = useState(!cachedDashboardData);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { colors, isDark } = useTheme();
  const hasFetched = useRef(false);

  // Transaction filtering state
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const now = Date.now();
    const isCacheValid = cachedDashboardData && (now - lastFetchTime) < CACHE_DURATION;

    // Only fetch if we don't have cached data or cache is expired
    if (!isCacheValid && !hasFetched.current) {
      hasFetched.current = true;
      fetchDashboardData();
    }
  }, []);

  const fetchDashboardData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else if (!cachedDashboardData) {
        setLoading(true);
      }
      setError(null);
      const data = await bankApi.getDashboard();

      console.log("Dashboard data", data);
      
      // Update cache
      cachedDashboardData = data;
      lastFetchTime = Date.now();

      setDashboardData(data);
	    } catch (err: any) {
	      // Don't show error if session expired - app will redirect to login
	      if (err?.sessionExpired) {
	        // Session expiration is handled globally via Redux/App state changes
	        return;
	      }
	      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    // Force refresh - reset the fetch flag and fetch new data
    hasFetched.current = false;
    fetchDashboardData(true);
  };

  // Filter transactions by category
  const getFilteredTransactions = (): DashboardTransaction[] => {
    if (!dashboardData?.recentTransactions) return [];

    if (!selectedCategory) {
      return dashboardData.recentTransactions;
    }

    return dashboardData.recentTransactions.filter(
      tx => tx.category === selectedCategory
    );
  };

  // Get unique categories from transactions
  const getCategories = (): string[] => {
    if (!dashboardData?.recentTransactions) return [];

    const categories = new Set(
      dashboardData.recentTransactions.map(tx => tx.category)
    );
    return Array.from(categories).sort();
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.secondary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading dashboard...</Text>
      </View>
    );
  }

  if (error || !dashboardData) {
    return (
      <View style={[styles.container, styles.centerContent, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.error }]}>⚠️ {error || 'Failed to load dashboard'}</Text>
        <TouchableOpacity onPress={() => fetchDashboardData()}>
          <Text style={[styles.retryText, { color: colors.primary }]}>Tap to retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const filteredTransactions = getFilteredTransactions();
  const categories = getCategories();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[colors.primary]}
          tintColor={colors.primary}
        />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Premium Hero Balance Section */}
      <HeroBalanceCard
        balance={dashboardData.balance.totalBalance}
        accountCount={dashboardData.balance.accountCount}
        lastSynced={new Date(dashboardData.balance.lastSyncedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        userName="User"
        isDark={isDark}
      />

      {/* Quick Stats Row with Premium Cards */}
      <View style={styles.statsRow}>
        <StatCard
          label="Income"
          value={`+₹${dashboardData.forecast.projected_income.toLocaleString('en-IN')}`}
          icon={TrendingUp}
          iconColor={colors.success}
          iconBgColor={isDark ? 'rgba(74,222,128,0.15)' : 'rgba(34,197,94,0.1)'}
          trend="up"
          isDark={isDark}
        />
        <StatCard
          label="Expenses"
          value={`-₹${dashboardData.forecast.projected_expense.toLocaleString('en-IN')}`}
          icon={TrendingDown}
          iconColor={colors.error}
          iconBgColor={isDark ? 'rgba(248,113,113,0.15)' : 'rgba(239,68,68,0.1)'}
          trend="down"
          isDark={isDark}
        />
      </View>

      {/* Premium AI Nudge Card */}
      {dashboardData.nudge && (
        <PremiumNudgeCard
          title={dashboardData.nudge.title || 'Smart Tip'}
          message={dashboardData.nudge.message}
          isDark={isDark}
        />
      )}

      {/* Premium Savings Goal Card */}
      <SavingsGoalCard
        title="Monthly Savings Goal"
        currentAmount={dashboardData.savingsGoal.totalSaved}
        targetAmount={dashboardData.savingsGoal.totalTarget}
        aiSuggestion="On track to meet your goal"
        isDark={isDark}
      />

      {/* Gamification Badges - Premium Style */}
      <View style={styles.gamificationRow}>
        <GamificationBadge
          emoji="🔥"
          value={dashboardData.gamification.currentStreak}
          label="Day Streak"
          glowColor="#f97316"
          isDark={isDark}
        />
        <GamificationBadge
          emoji="🏆"
          value={dashboardData.gamification.totalBadges}
          label="Badges"
          glowColor="#fbbf24"
          isDark={isDark}
        />
        <GamificationBadge
          emoji="⭐"
          value={dashboardData.gamification.activeChallenges.length}
          label="Tasks"
          glowColor="#8b5cf6"
          isDark={isDark}
        />
      </View>

      {/* Alerts - Premium Style */}
      {dashboardData.alerts.length > 0 && dashboardData.alerts.map((alert: any, index: number) => (
        <PremiumNudgeCard
          key={index}
          title="Alert"
          message={alert.message}
          isDark={isDark}
        />
      ))}

      {/* Recent Transactions Section */}
      <View style={styles.transactionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Transactions</Text>
        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: isDark ? 'rgba(76,175,80,0.15)' : 'rgba(46,125,50,0.1)' }]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} color={colors.primary} />
          <Text style={[styles.filterButtonText, { color: colors.primary }]}>Filter</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filters - Premium Chips */}
      {showFilters && categories.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
          contentContainerStyle={styles.filterContent}
        >
          <TouchableOpacity
            style={[
              styles.filterChip,
              { backgroundColor: isDark ? '#1e293b' : '#ffffff', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' },
              !selectedCategory && { backgroundColor: colors.primary, borderColor: colors.primary }
            ]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[
              styles.filterChipText,
              { color: colors.text },
              !selectedCategory && { color: '#ffffff' }
            ]}>
              All
            </Text>
          </TouchableOpacity>

          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.filterChip,
                { backgroundColor: isDark ? '#1e293b' : '#ffffff', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' },
                selectedCategory === category && { backgroundColor: colors.primary, borderColor: colors.primary }
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={styles.filterChipIcon}>{getCategoryIcon(category)}</Text>
              <Text style={[
                styles.filterChipText,
                { color: colors.text },
                selectedCategory === category && { color: '#ffffff' }
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Transactions List - Premium Glassmorphic Card */}
      <GlassmorphicCard style={styles.transactionsCard} isDark={isDark} variant="elevated">
        {filteredTransactions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📭</Text>
            <Text style={[styles.emptyStateTitle, { color: colors.text }]}>No Transactions Found</Text>
            <Text style={[styles.emptyStateText, { color: colors.textMuted }]}>
              {selectedCategory
                ? `No transactions in ${selectedCategory} category`
                : 'Connect your bank account to see transactions'}
            </Text>
            {selectedCategory && (
              <TouchableOpacity
                style={[styles.clearFilterButton, { backgroundColor: colors.primary }]}
                onPress={() => setSelectedCategory(null)}
              >
                <Text style={styles.clearFilterText}>Clear Filter</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <>
            {filteredTransactions.slice(0, 5).map((item, index) => (
              <TransactionItem
                key={item.id}
                merchant={item.merchant || item.description.substring(0, 30)}
                category={item.category}
                amount={item.amount}
                date={formatDate(item.txnDate)}
                direction={item.direction}
                categoryIcon={getCategoryIcon(item.category)}
                isDark={isDark}
                isLast={index === Math.min(filteredTransactions.length - 1, 4)}
              />
            ))}
            {filteredTransactions.length > 5 && (
              <TouchableOpacity style={styles.viewAllButton}>
                <Text style={[styles.viewAllText, { color: colors.primary }]}>
                  View All {filteredTransactions.length} Transactions
                </Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </GlassmorphicCard>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

/* -------------------------------- STYLES - Clean Modern Design ------------------------------ */

const styles = StyleSheet.create({
  container: { paddingBottom: 30 },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: { marginTop: 12, fontSize: 14 },
  errorText: { fontSize: 16, textAlign: 'center', marginBottom: 12 },
  retryText: { fontSize: 14, textDecorationLine: 'underline' },

  /* Balance Card */
  balanceCard: {
    margin: 16,
    padding: 28,
    borderRadius: 24,
    alignItems: "center",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  balanceLabel: { color: "rgba(255,255,255,0.9)", fontSize: 14, fontWeight: "500" },
  balanceAmount: { color: "#fff", fontSize: 36, fontWeight: "700", marginVertical: 8 },
  balanceMeta: { flexDirection: "row", alignItems: "center", gap: 12 },
  balanceSubtext: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  syncBadge: { backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  syncText: { color: "#fff", fontSize: 11, fontWeight: "500" },

  /* Quick Stats */
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statValue: { fontSize: 16, fontWeight: "700" },
  statLabel: { fontSize: 12, marginTop: 4 },

  /* AI Tip */
  tipCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  tipIcon: { fontSize: 20 },
  tipText: { flex: 1, fontSize: 13, lineHeight: 18 },

  /* Savings Goal - Simplified */
  goalCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 18,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  goalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  goalTitle: { fontSize: 16, fontWeight: "600" },
  goalAmount: { fontSize: 13, marginTop: 4 },
  progressCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  progressPercent: { fontSize: 14, fontWeight: "700" },
  progressBar: { height: 6, borderRadius: 3 },
  progressFill: { height: 6, borderRadius: 3 },

  /* Gamification - Compact Row */
  gamificationRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    gap: 10,
    marginBottom: 12,
  },
  gamificationItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    gap: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  gamificationEmoji: { fontSize: 24 },
  gamificationValue: { fontSize: 18, fontWeight: "700" },
  gamificationLabel: { fontSize: 11 },

  /* Alerts */
  alertCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  alertIcon: { fontSize: 18 },
  alertText: { flex: 1, fontSize: 13 },

  /* Section Title */
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 0 },

  /* Transactions */
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterButtonText: { fontSize: 13, fontWeight: '500' },
  filterContainer: { marginBottom: 12 },
  filterContent: { paddingHorizontal: 16, gap: 8 },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    gap: 6,
  },
  filterChipActive: {},
  filterChipIcon: { fontSize: 14 },
  filterChipText: { fontSize: 12 },
  filterChipTextActive: { fontWeight: '600' },
  transactionsCard: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateIcon: { fontSize: 48, marginBottom: 12 },
  emptyStateTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  emptyStateText: { fontSize: 13, textAlign: 'center', marginBottom: 16 },
  clearFilterButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  clearFilterText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  transactionRow: {
    flexDirection: "row",
    padding: 14,
    alignItems: "center",
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  txName: { fontSize: 14, fontWeight: "500" },
  txMeta: { fontSize: 11, marginTop: 2 },
  txAmount: { fontSize: 14, fontWeight: "600" },

  /* View All Button */
  viewAllButton: {
    padding: 16,
    alignItems: 'center' as const,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
});
