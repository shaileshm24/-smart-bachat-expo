import React, { useMemo, useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl } from "react-native";
import { Button } from "react-native-paper";
import { TrendingDown } from "lucide-react-native";
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle } from "react-native-svg";
import { bankApi, Transaction } from "../services/api";
import { useTheme } from "../contexts/ThemeContext";
import { getCategoryConfig } from "../utils/categoryIcons";
import { GlassmorphicCard, CategoryCard, TransactionItem } from "./ui/premium";

// Helper to convert paisa to rupees
const paisaToRupees = (paisa: number): number => paisa / 100;

// Helper function to get category icon emoji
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

// Module-level cache to persist data across tab switches
let cachedTransactions: Transaction[] = [];
let cachedPageSize = 20;

// Page size options
const PAGE_SIZE_OPTIONS = [20, 50, 100];

interface ExpensesProps {
  onNavigateToCategoryDetails?: (category: string) => void;
}

export function Expenses({ onNavigateToCategoryDetails }: ExpensesProps) {
  const { colors, isDark } = useTheme();
  const [transactions, setTransactions] = useState<Transaction[]>(cachedTransactions);
  const [loading, setLoading] = useState<boolean>(cachedTransactions.length === 0);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(cachedPageSize);
  const hasFetched = useRef(false);

  useEffect(() => {
    // Only fetch if we don't have cached data
    if (cachedTransactions.length === 0 && !hasFetched.current) {
      hasFetched.current = true;
      fetchAllTransactions();
    }
  }, []);

  const fetchAllTransactions = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch a large batch of transactions using new API
      const response = await bankApi.getTransactions({ page: 0, size: 1000 });
      setTransactions(response.transactions);
      cachedTransactions = response.transactions;
    } catch (err: any) {
      if (err?.sessionExpired) {
        return;
      }
      setError(err?.message || "Failed to load expenses");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    hasFetched.current = false;
    setCurrentPage(0);
    fetchAllTransactions();
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    cachedPageSize = newSize;
    setCurrentPage(0); // Reset to first page when changing page size
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  // Derive categories + totals from real transactions (convert paisa to rupees)
  const categories = useMemo(() => {
    const map = new Map<string, { spent: number; count: number }>();
    transactions.forEach((t) => {
      const key = t.category || "OTHER";
      const current = map.get(key) || { spent: 0, count: 0 };
      const delta = t.direction === "DEBIT" ? paisaToRupees(t.amount) : 0;
      map.set(key, { spent: current.spent + delta, count: current.count + 1 });
    });
    return Array.from(map.entries()).map(([name, value]) => ({
      name,
      spent: value.spent,
      count: value.count,
    }));
  }, [transactions]);

  // Calculate pagination
  const totalTransactions = transactions.length;
  const totalPages = Math.ceil(totalTransactions / pageSize);
  const startIndex = currentPage * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalTransactions);

  // Get current page's transactions
  const paginatedTransactions = useMemo(
    () => transactions.slice(startIndex, endIndex),
    [transactions, startIndex, endIndex]
  );

  const totalSpent = useMemo(
    () =>
      transactions
        .filter((t) => t.direction === "DEBIT")
        .reduce((sum, t) => sum + paisaToRupees(t.amount), 0),
    [transactions]
  );

  // Generate page numbers to display
  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 0; i < totalPages; i++) pages.push(i);
    } else {
      // Always show first page
      pages.push(0);

      if (currentPage > 2) pages.push('...');

      // Show pages around current
      const start = Math.max(1, currentPage - 1);
      const end = Math.min(totalPages - 2, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPages - 3) pages.push('...');

      // Always show last page
      if (totalPages > 1) pages.push(totalPages - 1);
    }
    return pages;
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.secondary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading expenses...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.error }]}>⚠️ {error}</Text>
        <Button mode="contained" onPress={() => { setLoading(true); setError(null); }}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ paddingBottom: 20, backgroundColor: colors.background }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          colors={[colors.primary]}
          tintColor={colors.primary}
        />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Premium Expense Summary Hero */}
      <View style={styles.summaryCard}>
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="expenseHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={isDark ? '#1e3a5f' : '#2e7d32'} />
              <Stop offset="50%" stopColor={isDark ? '#0d47a1' : '#1b5e20'} />
              <Stop offset="100%" stopColor={isDark ? '#1a237e' : '#004d40'} />
            </LinearGradient>
            <RadialGradient id="expenseGlow" cx="80%" cy="20%" r="60%">
              <Stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
              <Stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#expenseHeroGrad)" />
          <Circle cx="80%" cy="20%" r="80" fill="url(#expenseGlow)" />
        </Svg>

        <View style={styles.summaryContent}>
          <Text style={styles.summaryLabel}>Total Spent This Month</Text>
          <Text style={styles.summaryAmount}>₹{totalSpent.toLocaleString('en-IN')}</Text>
          <View style={styles.summaryBadge}>
            <TrendingDown size={14} color="#fff" />
            <Text style={styles.summaryMeta}>{transactions.length} transactions</Text>
          </View>
        </View>
      </View>

      {/* Category Breakdown - Premium Cards */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>By Category</Text>

        {categories.map((category, index) => {
          const config = getCategoryConfig(category.name);
          const percentage = totalSpent > 0 ? Math.round((category.spent / totalSpent) * 100) : 0;

          return (
            <CategoryCard
              key={index}
              name={category.name}
              amount={category.spent}
              percentage={percentage}
              transactionCount={category.count}
              icon={config.icon}
              color={config.color}
              bgColor={config.bgColor}
              onPress={() => onNavigateToCategoryDetails?.(category.name)}
              isDark={isDark}
            />
          );
        })}
      </View>

      {/* Transactions */}
      <View style={{ padding: 16 }}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 0 }]}>
              All Transactions
            </Text>
            <Text style={[styles.txCountText, { color: colors.textMuted }]}>
              Showing {startIndex + 1}-{endIndex} of {totalTransactions} transaction{totalTransactions !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        {/* Page Size Selector - Premium Pills */}
        <View style={styles.pageSizeContainer}>
          <Text style={[styles.pageSizeLabel, { color: colors.textSecondary }]}>Per page:</Text>
          {PAGE_SIZE_OPTIONS.map((size) => (
            <TouchableOpacity
              key={size}
              onPress={() => handlePageSizeChange(size)}
              style={[
                styles.pageSizeButton,
                {
                  backgroundColor: pageSize === size ? colors.primary : 'transparent',
                  borderColor: pageSize === size ? colors.primary : (isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'),
                  borderWidth: 1,
                },
              ]}
            >
              <Text style={{ color: pageSize === size ? '#fff' : colors.text, fontSize: 12, fontWeight: '500' }}>
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Premium Transactions Card */}
        <GlassmorphicCard isDark={isDark} variant="elevated" style={styles.card}>
          {paginatedTransactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
                No transactions found.
              </Text>
            </View>
          ) : (
            <>
              {paginatedTransactions.map((t, index) => (
                <TransactionItem
                  key={t.id}
                  merchant={t.merchant || t.description.substring(0, 30)}
                  category={`${t.category} • ${t.txnType}`}
                  amount={paisaToRupees(t.amount)}
                  date={new Date(t.txnDate).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  direction={t.direction}
                  categoryIcon={getCategoryIcon(t.category)}
                  isDark={isDark}
                  isLast={index === paginatedTransactions.length - 1}
                />
              ))}
            </>
          )}
        </GlassmorphicCard>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <View style={styles.paginationContainer}>
            {/* Previous Button */}
            <TouchableOpacity
              onPress={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0}
              style={[
                styles.paginationButton,
                {
                  borderColor: colors.border,
                  opacity: currentPage === 0 ? 0.4 : 1,
                },
              ]}
            >
              <Text style={{ color: colors.text }}>←</Text>
            </TouchableOpacity>

            {/* Page Numbers */}
            {getPageNumbers().map((pageNum, index) => (
              typeof pageNum === 'string' ? (
                <Text key={`ellipsis-${index}`} style={[styles.paginationEllipsis, { color: colors.textMuted }]}>
                  {pageNum}
                </Text>
              ) : (
                <TouchableOpacity
                  key={pageNum}
                  onPress={() => handlePageChange(pageNum)}
                  style={[
                    styles.paginationButton,
                    {
                      backgroundColor: currentPage === pageNum ? colors.secondary : 'transparent',
                      borderColor: currentPage === pageNum ? colors.secondary : colors.border,
                    },
                  ]}
                >
                  <Text style={{ color: currentPage === pageNum ? '#fff' : colors.text, fontSize: 12 }}>
                    {pageNum + 1}
                  </Text>
                </TouchableOpacity>
              )
            ))}

            {/* Next Button */}
            <TouchableOpacity
              onPress={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              style={[
                styles.paginationButton,
                {
                  borderColor: colors.border,
                  opacity: currentPage === totalPages - 1 ? 0.4 : 1,
                },
              ]}
            >
              <Text style={{ color: colors.text }}>→</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  loadingText: { marginTop: 10, fontSize: 14 },
  errorText: { fontSize: 14, marginBottom: 14, textAlign: "center" },

  /* Summary Hero Card */
  summaryCard: {
    margin: 16,
    padding: 28,
    borderRadius: 24,
    overflow: 'hidden' as const,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  summaryContent: {
    alignItems: 'center' as const,
    zIndex: 1,
  },
  summaryLabel: { color: "rgba(255,255,255,0.9)", fontSize: 14, fontWeight: "500" as const },
  summaryAmount: { color: "#fff", fontSize: 42, fontWeight: "800" as const, marginVertical: 8 },
  summaryBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  summaryMeta: { color: "#fff", fontSize: 12, fontWeight: '500' as const },

  /* Section */
  sectionTitle: { marginVertical: 12, fontSize: 16, fontWeight: "600" },

  /* Categories Card */
  categoriesCard: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  categoryInfo: { flex: 1 },
  categoryName: { fontSize: 14, fontWeight: "500", marginBottom: 6 },
  categoryBar: { height: 4, borderRadius: 2, width: "100%" },
  categoryBarFill: { height: 4, borderRadius: 2 },
  categoryRight: { alignItems: "flex-end", marginLeft: 12 },
  categoryAmount: { fontSize: 14, fontWeight: "600" },
  categoryPercent: { fontSize: 11, marginTop: 2 },

  /* Transactions */
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  txCountText: { fontSize: 12, marginTop: 4 },
  card: {
    borderRadius: 20,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  transactionRow: { flexDirection: "row", padding: 14, alignItems: "center" },
  txIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  txName: { fontSize: 14, fontWeight: "500" },
  txCategory: { fontSize: 11, marginTop: 2 },
  txTime: { fontSize: 10, marginTop: 2 },
  txAmount: { fontSize: 14, fontWeight: "600" },
  emptyState: { padding: 40, alignItems: 'center' as const },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyStateText: { fontSize: 14, textAlign: 'center' as const },

  /* Pagination */
  pageSizeContainer: { flexDirection: "row", alignItems: "center", marginBottom: 12, gap: 8 },
  pageSizeLabel: { fontSize: 12 },
  pageSizeButton: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16 },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
    gap: 6,
  },
  paginationButton: { width: 34, height: 34, borderRadius: 17, justifyContent: "center", alignItems: "center" },
  paginationEllipsis: { paddingHorizontal: 6, fontSize: 12 },
});
