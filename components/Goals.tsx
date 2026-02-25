import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  RefreshControl,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Card, Button, Badge, ProgressBar, Portal, Modal } from "react-native-paper";
import { Plus, Calendar, TrendingUp, Sparkles, Pause, Play, Target, AlertTriangle, CheckCircle, Lightbulb, Brain, Edit3, Trash2 } from "lucide-react-native";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchGoals,
  fetchGoalsSummary,
  createGoal,
  updateGoal,
  addContribution,
  pauseGoal,
  resumeGoal,
  deleteGoal,
  clearError,
  fetchGoalInsights,
  fetchGoalAdvice,
  clearGoalAdvice,
} from "../store/slices/goalsSlice";
import { GoalType, GoalPriority, Goal } from "../services/api";

// Goal type options for the create modal
const GOAL_TYPES: { value: GoalType; label: string; icon: string }[] = [
  { value: 'TRAVEL', label: 'Travel', icon: '✈️' },
  { value: 'GADGET', label: 'Gadget', icon: '💻' },
  { value: 'EMERGENCY', label: 'Emergency', icon: '🛡️' },
  { value: 'HOME', label: 'Home', icon: '🏠' },
  { value: 'VEHICLE', label: 'Vehicle', icon: '🚗' },
  { value: 'EDUCATION', label: 'Education', icon: '📚' },
  { value: 'WEDDING', label: 'Wedding', icon: '💒' },
  { value: 'CUSTOM', label: 'Custom', icon: '🎯' },
];

export function Goals() {
  const dispatch = useAppDispatch();
  const { goals, summary, loading, creating, error, insights, loadingInsights, selectedGoalAdvice, loadingAdvice } = useAppSelector((state) => state.goals);
  const [refreshing, setRefreshing] = useState(false);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [contributionModalVisible, setContributionModalVisible] = useState(false);
  const [selectedGoalForContribution, setSelectedGoalForContribution] = useState<Goal | null>(null);
  const [adviceModalVisible, setAdviceModalVisible] = useState(false);
  const [selectedGoalForAdvice, setSelectedGoalForAdvice] = useState<Goal | null>(null);

  // New goal form state
  const [newGoalName, setNewGoalName] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [newGoalDeadline, setNewGoalDeadline] = useState("");
  const [newGoalDeadlineDate, setNewGoalDeadlineDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [newGoalType, setNewGoalType] = useState<GoalType>("CUSTOM");
  const [newGoalPriority, setNewGoalPriority] = useState<GoalPriority>("MEDIUM");

  // Contribution form state
  const [contributionAmount, setContributionAmount] = useState("");

  // Edit goal modal state
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedGoalForEdit, setSelectedGoalForEdit] = useState<Goal | null>(null);
  const [editGoalName, setEditGoalName] = useState("");
  const [editGoalTarget, setEditGoalTarget] = useState("");
  const [editGoalDeadline, setEditGoalDeadline] = useState("");
  const [editGoalDeadlineDate, setEditGoalDeadlineDate] = useState<Date | null>(null);
  const [showEditDatePicker, setShowEditDatePicker] = useState(false);
  const [editGoalType, setEditGoalType] = useState<GoalType>("CUSTOM");
  const [editGoalPriority, setEditGoalPriority] = useState<GoalPriority>("MEDIUM");

  // Fetch goals and insights on mount
  useEffect(() => {
    dispatch(fetchGoals(undefined));
    dispatch(fetchGoalsSummary());
    dispatch(fetchGoalInsights(true)); // Use AI-powered insights
  }, [dispatch]);

  // Handle refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(fetchGoals(undefined)),
      dispatch(fetchGoalsSummary()),
      dispatch(fetchGoalInsights(true)),
    ]);
    setRefreshing(false);
  }, [dispatch]);

  // Handle get AI advice for a goal
  const handleGetAdvice = (goal: Goal) => {
    setSelectedGoalForAdvice(goal);
    setAdviceModalVisible(true);
    dispatch(fetchGoalAdvice(goal));
  };

  // Get insight for a specific goal
  const getGoalInsight = (goalId: string) => {
    return insights?.goal_insights?.find(i => i.goal_id === goalId);
  };

  // Get health status based on score
  const getHealthStatus = (score: number): string => {
    if (score >= 80) return 'EXCELLENT';
    if (score >= 60) return 'GOOD';
    if (score >= 40) return 'FAIR';
    return 'POOR';
  };

  // Show error alert
  useEffect(() => {
    if (error) {
      Alert.alert('Error', error, [{ text: 'OK', onPress: () => dispatch(clearError()) }]);
    }
  }, [error, dispatch]);

  // Handle create goal
  const handleCreateGoal = async () => {
    if (!newGoalName.trim() || !newGoalTarget) {
      Alert.alert('Validation Error', 'Please enter goal name and target amount');
      return;
    }

    try {
      await dispatch(createGoal({
        name: newGoalName.trim(),
        goalType: newGoalType,
        targetAmount: Number(newGoalTarget),
        deadline: newGoalDeadline || undefined,
        priority: newGoalPriority,
        icon: GOAL_TYPES.find(t => t.value === newGoalType)?.icon,
      })).unwrap();

      // Reset form and close modal
      setModalVisible(false);
      setNewGoalName("");
      setNewGoalTarget("");
      setNewGoalDeadline("");
      setNewGoalType("CUSTOM");
      setNewGoalPriority("MEDIUM");

      // Refresh summary
      dispatch(fetchGoalsSummary());
    } catch (err) {
      // Error handled by Redux
    }
  };

  // Handle add contribution
  const handleAddContribution = async () => {
    if (!selectedGoalForContribution || !contributionAmount) return;

    try {
      await dispatch(addContribution({
        goalId: selectedGoalForContribution.id,
        data: { amount: Number(contributionAmount) },
      })).unwrap();

      setContributionModalVisible(false);
      setSelectedGoalForContribution(null);
      setContributionAmount("");
      dispatch(fetchGoalsSummary());
    } catch (err) {
      // Error handled by Redux
    }
  };

  // Handle pause/resume goal
  const handleToggleGoalStatus = async (goal: Goal) => {
    try {
      if (goal.status === 'ACTIVE') {
        await dispatch(pauseGoal({ goalId: goal.id })).unwrap();
      } else if (goal.status === 'PAUSED') {
        await dispatch(resumeGoal(goal.id)).unwrap();
      }
    } catch (err) {
      // Error handled by Redux
    }
  };

  // Handle delete goal
  const handleDeleteGoal = (goal: Goal) => {
    Alert.alert(
      'Delete Goal',
      `Are you sure you want to delete "${goal.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await dispatch(deleteGoal(goal.id)).unwrap();
              dispatch(fetchGoalsSummary());
            } catch (err) {
              // Error handled by Redux
            }
          },
        },
      ]
    );
  };

  // Handle opening edit modal
  const handleEditGoal = (goal: Goal) => {
    setSelectedGoalForEdit(goal);
    setEditGoalName(goal.name);
    setEditGoalTarget(goal.targetAmount.toString());
    setEditGoalType(goal.goalType);
    setEditGoalPriority(goal.priority);
    if (goal.deadline) {
      setEditGoalDeadlineDate(new Date(goal.deadline));
      setEditGoalDeadline(new Date(goal.deadline).toLocaleDateString('en-IN'));
    } else {
      setEditGoalDeadlineDate(null);
      setEditGoalDeadline("");
    }
    setEditModalVisible(true);
  };

  // Handle saving edited goal
  const handleSaveEditedGoal = async () => {
    if (!selectedGoalForEdit) return;
    if (!editGoalName.trim() || !editGoalTarget) {
      Alert.alert("Error", "Please fill in name and target amount");
      return;
    }
    const targetAmount = parseFloat(editGoalTarget);
    if (isNaN(targetAmount) || targetAmount <= 0) {
      Alert.alert("Error", "Please enter a valid target amount");
      return;
    }

    try {
      await dispatch(updateGoal({
        goalId: selectedGoalForEdit.id,
        data: {
          name: editGoalName.trim(),
          targetAmount,
          goalType: editGoalType,
          priority: editGoalPriority,
          deadline: editGoalDeadlineDate ? editGoalDeadlineDate.toISOString().split("T")[0] : undefined,
        }
      })).unwrap();
      setEditModalVisible(false);
      setSelectedGoalForEdit(null);
      dispatch(fetchGoalsSummary());
    } catch (err) {
      // Error handled by Redux
    }
  };

  // Calculate summary stats from API or local data
  const totalSaved = summary?.totalSavedAmount ?? goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = summary?.totalTargetAmount ?? goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  // Format date for display
  const formatDeadline = (deadline: string | null) => {
    if (!deadline) return 'No deadline';
    const date = new Date(deadline);
    return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
  };

  // Get color based on health status
  const getHealthColor = (status: string) => {
    switch (status) {
      case 'EXCELLENT': return '#2e7d32';
      case 'GOOD': return '#4caf50';
      case 'FAIR': return '#f39c12';
      case 'POOR': return '#e74c3c';
      default: return '#666';
    }
  };

  // Show loading state on initial load
  if (loading && goals.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text style={styles.loadingText}>Loading goals...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, paddingBottom: 20 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2e7d32']} />
      }
    >
      {/* Header with Add Goal */}
      <View style={{ padding: 16 }}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Savings Goals</Text>
            <Text style={styles.headerSubtitle}>
              Track and achieve your financial goals
            </Text>
          </View>
          <Button
            mode="contained"
            buttonColor="#2e7d32"
            onPress={() => setModalVisible(true)}
            style={{ height: 36 }}
            icon={() => <Plus size={16} color="white" />}
          >
            Add Goal
          </Button>
        </View>

        {/* Create Goal Modal - Premium Design */}
        <Portal>
          <Modal
            visible={modalVisible}
            onDismiss={() => setModalVisible(false)}
            contentContainerStyle={premiumStyles.premiumModalContainer}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Modal Header */}
              <View style={premiumStyles.premiumModalHeader}>
                <View style={premiumStyles.premiumModalIconContainer}>
                  <Target size={28} color="#fff" />
                </View>
                <Text style={premiumStyles.premiumModalTitle}>Create New Goal</Text>
                <Text style={premiumStyles.premiumModalSubtitle}>Set a savings target and start your journey</Text>
              </View>

              {/* Form Content */}
              <View style={premiumStyles.premiumModalContent}>
                {/* Goal Name Input */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Goal Name</Text>
                  <View style={premiumStyles.premiumInputContainer}>
                    <TextInput
                      placeholder="e.g., Dream Vacation, New Phone"
                      placeholderTextColor="#999"
                      value={newGoalName}
                      onChangeText={setNewGoalName}
                      style={premiumStyles.premiumInput}
                    />
                  </View>
                </View>

                {/* Target Amount Input */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Target Amount</Text>
                  <View style={premiumStyles.premiumInputContainer}>
                    <Text style={premiumStyles.premiumInputPrefix}>₹</Text>
                    <TextInput
                      placeholder="50,000"
                      placeholderTextColor="#999"
                      value={newGoalTarget}
                      onChangeText={setNewGoalTarget}
                      keyboardType="numeric"
                      style={[premiumStyles.premiumInput, { paddingLeft: 4 }]}
                    />
                  </View>
                </View>

                {/* Deadline Date Picker */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Target Date (Optional)</Text>
                  <TouchableOpacity
                    style={premiumStyles.premiumDateButton}
                    onPress={() => setShowDatePicker(true)}
                  >
                    <Calendar size={20} color="#034a67" />
                    <Text style={[premiumStyles.premiumDateText, !newGoalDeadline && { color: "#999" }]}>
                      {newGoalDeadline
                        ? new Date(newGoalDeadline).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })
                        : "Choose a deadline"}
                    </Text>
                    {newGoalDeadline && (
                      <TouchableOpacity
                        onPress={() => { setNewGoalDeadline(""); setNewGoalDeadlineDate(null); }}
                        style={{ padding: 4 }}
                      >
                        <Text style={{ color: "#e74c3c", fontSize: 12 }}>Clear</Text>
                      </TouchableOpacity>
                    )}
                  </TouchableOpacity>
                  {showDatePicker && (
                    <DateTimePicker
                      value={newGoalDeadlineDate || new Date()}
                      mode="date"
                      display={Platform.OS === "ios" ? "spinner" : "default"}
                      minimumDate={new Date()}
                      onChange={(event: DateTimePickerEvent, selectedDate?: Date) => {
                        setShowDatePicker(Platform.OS === "ios");
                        if (event.type === "set" && selectedDate) {
                          setNewGoalDeadlineDate(selectedDate);
                          const year = selectedDate.getFullYear();
                          const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
                          const day = String(selectedDate.getDate()).padStart(2, "0");
                          setNewGoalDeadline(`${year}-${month}-${day}`);
                        }
                      }}
                    />
                  )}
                </View>

                {/* Goal Type Selector */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Category</Text>
                  <View style={premiumStyles.premiumTypeGrid}>
                    {GOAL_TYPES.map((type) => (
                      <TouchableOpacity
                        key={type.value}
                        style={[
                          premiumStyles.premiumTypeCard,
                          newGoalType === type.value && premiumStyles.premiumTypeCardSelected
                        ]}
                        onPress={() => setNewGoalType(type.value)}
                      >
                        <Text style={premiumStyles.premiumTypeIcon}>{type.icon}</Text>
                        <Text style={[
                          premiumStyles.premiumTypeLabel,
                          newGoalType === type.value && premiumStyles.premiumTypeLabelSelected
                        ]}>
                          {type.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Priority Selector */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Priority</Text>
                  <View style={premiumStyles.premiumPriorityContainer}>
                    {(['LOW', 'MEDIUM', 'HIGH'] as GoalPriority[]).map((priority) => (
                      <TouchableOpacity
                        key={priority}
                        style={[
                          premiumStyles.premiumPriorityButton,
                          newGoalPriority === priority && premiumStyles.premiumPriorityButtonSelected,
                          newGoalPriority === priority && priority === 'HIGH' && { backgroundColor: '#e74c3c' },
                          newGoalPriority === priority && priority === 'MEDIUM' && { backgroundColor: '#f39c12' },
                          newGoalPriority === priority && priority === 'LOW' && { backgroundColor: '#2e7d32' },
                        ]}
                        onPress={() => setNewGoalPriority(priority)}
                      >
                        <Text style={[
                          premiumStyles.premiumPriorityText,
                          newGoalPriority === priority && { color: '#fff' }
                        ]}>
                          {priority}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={premiumStyles.premiumModalActions}>
                <TouchableOpacity
                  style={premiumStyles.premiumCancelButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={premiumStyles.premiumCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[premiumStyles.premiumCreateButton, creating && { opacity: 0.7 }]}
                  onPress={handleCreateGoal}
                  disabled={creating}
                >
                  {creating ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <>
                      <Plus size={18} color="#fff" />
                      <Text style={premiumStyles.premiumCreateText}>Create Goal</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Modal>
        </Portal>

        {/* Contribution Modal */}
        <Portal>
          <Modal
            visible={contributionModalVisible}
            onDismiss={() => {
              setContributionModalVisible(false);
              setSelectedGoalForContribution(null);
              setContributionAmount("");
            }}
            contentContainerStyle={styles.modalContainer}
          >
            <Text style={styles.modalTitle}>
              Add to "{selectedGoalForContribution?.name}"
            </Text>
            <TextInput
              placeholder="Amount (₹)"
              value={contributionAmount}
              onChangeText={setContributionAmount}
              keyboardType="numeric"
              style={styles.input}
            />
            <Button
              mode="contained"
              buttonColor="#2e7d32"
              style={{ marginTop: 12 }}
              onPress={handleAddContribution}
            >
              Add Contribution
            </Button>
          </Modal>
        </Portal>

        {/* Edit Goal Modal */}
        <Portal>
          <Modal
            visible={editModalVisible}
            onDismiss={() => {
              setEditModalVisible(false);
              setSelectedGoalForEdit(null);
            }}
            contentContainerStyle={premiumStyles.premiumModalContainer}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Premium Header */}
              <View style={premiumStyles.premiumModalHeader}>
                <View style={premiumStyles.premiumModalIconContainer}>
                  <Edit3 size={28} color="#fff" />
                </View>
                <Text style={premiumStyles.premiumModalTitle}>Edit Goal</Text>
                <Text style={premiumStyles.premiumModalSubtitle}>Update your savings goal details</Text>
              </View>

              {/* Form Fields */}
              <View style={premiumStyles.premiumModalContent}>
                {/* Goal Name */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Goal Name</Text>
                  <View style={premiumStyles.premiumInputContainer}>
                    <TextInput
                      placeholder="What are you saving for?"
                      value={editGoalName}
                      onChangeText={setEditGoalName}
                      style={premiumStyles.premiumInput}
                      placeholderTextColor="#999"
                    />
                  </View>
                </View>

                {/* Target Amount */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Target Amount</Text>
                  <View style={premiumStyles.premiumInputContainer}>
                    <Text style={premiumStyles.premiumInputPrefix}>₹</Text>
                    <TextInput
                      placeholder="50,000"
                      value={editGoalTarget}
                      onChangeText={setEditGoalTarget}
                      keyboardType="numeric"
                      style={[premiumStyles.premiumInput, { paddingLeft: 4 }]}
                      placeholderTextColor="#999"
                    />
                  </View>
                </View>

                {/* Deadline */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Target Date (Optional)</Text>
                  <TouchableOpacity
                    style={premiumStyles.premiumDateButton}
                    onPress={() => setShowEditDatePicker(true)}
                  >
                    <Calendar size={20} color="#034a67" />
                    <Text style={[premiumStyles.premiumDateText, !editGoalDeadline && { color: "#999" }]}>
                      {editGoalDeadline
                        ? new Date(editGoalDeadlineDate!).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })
                        : "Choose a deadline"}
                    </Text>
                    {editGoalDeadline && (
                      <TouchableOpacity
                        onPress={() => {
                          setEditGoalDeadlineDate(null);
                          setEditGoalDeadline("");
                        }}
                        style={{ padding: 4 }}
                      >
                        <Text style={{ color: "#e74c3c", fontSize: 12 }}>Clear</Text>
                      </TouchableOpacity>
                    )}
                  </TouchableOpacity>
                  {showEditDatePicker && (
                    <DateTimePicker
                      value={editGoalDeadlineDate || new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      minimumDate={new Date()}
                      onChange={(_event: DateTimePickerEvent, selectedDate?: Date) => {
                        setShowEditDatePicker(Platform.OS === 'ios');
                        if (selectedDate) {
                          setEditGoalDeadlineDate(selectedDate);
                          setEditGoalDeadline(selectedDate.toISOString().split('T')[0]);
                        }
                      }}
                    />
                  )}
                </View>

                {/* Category */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Category</Text>
                  <View style={premiumStyles.premiumTypeGrid}>
                    {GOAL_TYPES.map((type) => (
                      <TouchableOpacity
                        key={type.value}
                        style={[
                          premiumStyles.premiumTypeCard,
                          editGoalType === type.value && premiumStyles.premiumTypeCardSelected
                        ]}
                        onPress={() => setEditGoalType(type.value)}
                      >
                        <Text style={premiumStyles.premiumTypeIcon}>{type.icon}</Text>
                        <Text style={[
                          premiumStyles.premiumTypeLabel,
                          editGoalType === type.value && premiumStyles.premiumTypeLabelSelected
                        ]}>{type.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Priority */}
                <View style={premiumStyles.premiumInputGroup}>
                  <Text style={premiumStyles.premiumInputLabel}>Priority</Text>
                  <View style={premiumStyles.premiumPriorityContainer}>
                    {(['LOW', 'MEDIUM', 'HIGH'] as GoalPriority[]).map((priority) => (
                      <TouchableOpacity
                        key={priority}
                        style={[
                          premiumStyles.premiumPriorityButton,
                          editGoalPriority === priority && premiumStyles.premiumPriorityButtonSelected,
                          editGoalPriority === priority && priority === 'HIGH' && { backgroundColor: '#e74c3c' },
                          editGoalPriority === priority && priority === 'MEDIUM' && { backgroundColor: '#f39c12' },
                          editGoalPriority === priority && priority === 'LOW' && { backgroundColor: '#2e7d32' },
                        ]}
                        onPress={() => setEditGoalPriority(priority)}
                      >
                        <Text style={[
                          premiumStyles.premiumPriorityText,
                          editGoalPriority === priority && { color: '#fff' }
                        ]}>
                          {priority}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={premiumStyles.premiumModalActions}>
                <TouchableOpacity
                  style={premiumStyles.premiumCancelButton}
                  onPress={() => {
                    setEditModalVisible(false);
                    setSelectedGoalForEdit(null);
                  }}
                >
                  <Text style={premiumStyles.premiumCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[premiumStyles.premiumCreateButton, { backgroundColor: '#034a67' }]}
                  onPress={handleSaveEditedGoal}
                >
                  <CheckCircle size={18} color="#fff" />
                  <Text style={premiumStyles.premiumCreateText}>Save Changes</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Modal>
        </Portal>

        {/* AI Health Score Section */}
        {loadingInsights ? (
          <Card style={[styles.card, styles.healthScoreCard]}>
            <View style={styles.rowStart}>
              <Brain size={20} color="#034a67" />
              <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>AI Health Score</Text>
            </View>
            <View style={{ alignItems: "center", paddingVertical: 16 }}>
              <ActivityIndicator size="small" color="#034a67" />
              <Text style={[styles.grayText, { marginTop: 8 }]}>Analyzing your goals...</Text>
            </View>
          </Card>
        ) : insights && typeof insights.overall_health_score === 'number' ? (
          <Card style={[styles.card, styles.healthScoreCard]}>
            <View style={styles.rowBetween}>
              <View style={styles.rowStart}>
                <Brain size={20} color="#034a67" />
                <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>AI Health Score</Text>
              </View>
              <View style={[styles.healthBadge, { backgroundColor: getHealthColor(getHealthStatus(insights.overall_health_score)) }]}>
                <Text style={styles.healthBadgeText}>{Math.round(insights.overall_health_score)}</Text>
              </View>
            </View>
            <Text style={[styles.healthStatusText, { color: getHealthColor(getHealthStatus(insights.overall_health_score)) }]}>
              {getHealthStatus(insights.overall_health_score)}
            </Text>
            {insights.goals_summary && (
              <View style={[styles.rowBetween, { marginTop: 8 }]}>
                <View style={styles.healthStat}>
                  <Target size={14} color="#034a67" />
                  <Text style={styles.healthStatText}>{insights.goals_summary.active_goals ?? 0} active</Text>
                </View>
                <View style={styles.healthStat}>
                  <CheckCircle size={14} color="#2e7d32" />
                  <Text style={styles.healthStatText}>{insights.goals_summary.completed_goals ?? 0} completed</Text>
                </View>
                <View style={styles.healthStat}>
                  <TrendingUp size={14} color="#034a67" />
                  <Text style={styles.healthStatText}>{Math.round(insights.goals_summary.overall_progress ?? 0)}% progress</Text>
                </View>
              </View>
            )}
          </Card>
        ) : (
          <Card style={[styles.card, styles.healthScoreCard]}>
            <View style={styles.rowStart}>
              <Brain size={20} color="#034a67" />
              <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>AI Health Score</Text>
            </View>
            <Text style={[styles.grayText, { marginTop: 8 }]}>
              Add goals to get your personalized AI health score and insights.
            </Text>
          </Card>
        )}

        {/* Motivational Message */}
        {insights?.motivational_message && (
          <Card style={[styles.card, { backgroundColor: "#e8f4f8", borderColor: "#034a6720" }]}>
            <View style={styles.rowStart}>
              <Sparkles size={20} color="#034a67" />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={[styles.aiText, { fontStyle: "italic" }]}>
                  "{insights.motivational_message}"
                </Text>
              </View>
            </View>
          </Card>
        )}
      </View>

      {/* Overall Progress */}
      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <Card style={[styles.card, { backgroundColor: "#e6f2e7", borderColor: "#2e7d3220" }]}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Total Progress</Text>
            <Badge style={{ backgroundColor: "#2e7d32", color: "#fff" }}>{`${overallProgress}%`}</Badge>
          </View>
          <View style={{ marginTop: 8 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.grayText}>Total Saved</Text>
              <Text style={styles.greenText}>₹{totalSaved.toLocaleString("en-IN")}</Text>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.grayText}>Total Goal</Text>
              <Text style={styles.blueText}>₹{totalTarget.toLocaleString("en-IN")}</Text>
            </View>
            <ProgressBar progress={overallProgress / 100} color="#2e7d32" style={{ height: 8, marginTop: 8 }} />
            {summary && (
              <View style={[styles.rowBetween, { marginTop: 8 }]}>
                <Text style={styles.grayText}>
                  {summary.activeGoals} active • {summary.completedGoals} completed
                </Text>
                <Text style={summary.goalsBehindSchedule > 0 ? styles.warningText : styles.greenText}>
                  {summary.goalsOnTrack} on track
                </Text>
              </View>
            )}
          </View>
        </Card>
      </View>

      {/* Goals List - Premium Redesign */}
      <View style={{ paddingHorizontal: 16 }}>
        {goals.length === 0 ? (
          <View style={goalCardStyles.emptyStateContainer}>
            <View style={goalCardStyles.emptyStateIcon}>
              <Target size={48} color="#034a67" />
            </View>
            <Text style={goalCardStyles.emptyStateTitle}>No Goals Yet</Text>
            <Text style={goalCardStyles.emptyStateText}>
              Start your savings journey by creating your first goal
            </Text>
            <TouchableOpacity
              style={goalCardStyles.emptyStateButton}
              onPress={() => setModalVisible(true)}
            >
              <Plus size={20} color="#fff" />
              <Text style={goalCardStyles.emptyStateButtonText}>Create First Goal</Text>
            </TouchableOpacity>
          </View>
        ) : (
          goals.map((goal) => {
            const remaining = goal.targetAmount - goal.currentAmount;
            const status = goal.status?.toUpperCase();
            const isPaused = status === 'PAUSED';
            const isCompleted = status === 'COMPLETED' || goal.progressPercent >= 100;
            const goalTypeInfo = GOAL_TYPES.find(t => t.value === goal.goalType);
            const goalIcon = goalTypeInfo?.icon || '🎯';
            const priorityColor = goal.priority === 'HIGH' ? '#e74c3c' : goal.priority === 'LOW' ? '#2e7d32' : '#f39c12';

            return (
              <View key={goal.id} style={[goalCardStyles.cardContainer, isPaused && goalCardStyles.cardContainerPaused]}>
                {/* Priority Indicator Strip */}
                <View style={[goalCardStyles.priorityStrip, { backgroundColor: priorityColor }]} />

                {/* Card Header */}
                <View style={goalCardStyles.cardHeader}>
                  <View style={[goalCardStyles.iconContainer, isPaused && goalCardStyles.iconContainerPaused]}>
                    <Text style={goalCardStyles.iconText}>{goalIcon}</Text>
                  </View>

                  <View style={goalCardStyles.headerContent}>
                    <View style={goalCardStyles.titleRow}>
                      <Text style={[goalCardStyles.goalName, isPaused && goalCardStyles.goalNamePaused]} numberOfLines={1}>
                        {goal.name}
                      </Text>
                      <View style={[goalCardStyles.progressBadge, isCompleted && goalCardStyles.progressBadgeCompleted]}>
                        <Text style={[goalCardStyles.progressBadgeText, isCompleted && goalCardStyles.progressBadgeTextCompleted]}>
                          {Math.round(goal.progressPercent)}%
                        </Text>
                      </View>
                    </View>

                    <View style={goalCardStyles.metaRow}>
                      <View style={goalCardStyles.metaItem}>
                        <Calendar size={12} color="#888" />
                        <Text style={goalCardStyles.metaText}>{formatDeadline(goal.deadline)}</Text>
                      </View>
                      <View style={[goalCardStyles.typePill, isPaused && goalCardStyles.typePillPaused]}>
                        <Text style={[goalCardStyles.typePillText, isPaused && goalCardStyles.typePillTextPaused]}>
                          {goal.goalType}
                        </Text>
                      </View>
                      {isPaused && (
                        <View style={goalCardStyles.pausedPill}>
                          <Pause size={10} color="#f39c12" />
                          <Text style={goalCardStyles.pausedPillText}>PAUSED</Text>
                        </View>
                      )}
                    </View>
                  </View>

                  {/* Edit/Delete Actions */}
                  <View style={goalCardStyles.actionIcons}>
                    <TouchableOpacity
                      style={goalCardStyles.actionIconButton}
                      onPress={() => handleEditGoal(goal)}
                    >
                      <Edit3 size={16} color="#034a67" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={goalCardStyles.actionIconButton}
                      onPress={() => handleDeleteGoal(goal)}
                    >
                      <Trash2 size={16} color="#e74c3c" />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Progress Section */}
                <View style={goalCardStyles.progressSection}>
                  <View style={goalCardStyles.progressBarContainer}>
                    <View
                      style={[
                        goalCardStyles.progressBarFill,
                        { width: `${Math.min(goal.progressPercent, 100)}%` },
                        isPaused && goalCardStyles.progressBarFillPaused,
                        isCompleted && goalCardStyles.progressBarFillCompleted
                      ]}
                    />
                  </View>

                  <View style={goalCardStyles.amountRow}>
                    <View style={goalCardStyles.amountItem}>
                      <Text style={goalCardStyles.amountLabel}>Saved</Text>
                      <Text style={goalCardStyles.amountValue}>₹{goal.currentAmount.toLocaleString("en-IN")}</Text>
                    </View>
                    <View style={goalCardStyles.amountDivider} />
                    <View style={goalCardStyles.amountItem}>
                      <Text style={goalCardStyles.amountLabel}>Target</Text>
                      <Text style={goalCardStyles.amountValue}>₹{goal.targetAmount.toLocaleString("en-IN")}</Text>
                    </View>
                    <View style={goalCardStyles.amountDivider} />
                    <View style={goalCardStyles.amountItem}>
                      <Text style={goalCardStyles.amountLabel}>Remaining</Text>
                      <Text style={[goalCardStyles.amountValue, goalCardStyles.amountRemaining]}>
                        ₹{remaining.toLocaleString("en-IN")}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* AI Insight */}
                {(() => {
                  const insight = getGoalInsight(goal.id);
                  if (!insight) return null;
                  const insightColor = insight.insight_type === 'WARNING' ? '#f39c12' :
                                       insight.insight_type === 'ACHIEVEMENT' ? '#2e7d32' : '#034a67';
                  return (
                    <View style={[goalCardStyles.insightContainer, { borderLeftColor: insightColor }]}>
                      <View style={goalCardStyles.insightHeader}>
                        <Lightbulb size={14} color={insightColor} />
                        <Text style={[goalCardStyles.insightTitle, { color: insightColor }]}>{insight.title}</Text>
                      </View>
                      <Text style={goalCardStyles.insightMessage}>{insight.message}</Text>
                      {insight.action_items && insight.action_items.length > 0 && (
                        <View style={goalCardStyles.insightAction}>
                          <CheckCircle size={12} color="#2e7d32" />
                          <Text style={goalCardStyles.insightActionText}>{insight.action_items[0]}</Text>
                        </View>
                      )}
                    </View>
                  );
                })()}

                {/* Action Buttons */}
                {isCompleted ? (
                  <View style={goalCardStyles.completedBanner}>
                    <CheckCircle size={20} color="#2e7d32" />
                    <Text style={goalCardStyles.completedText}>Goal Achieved! 🎉</Text>
                  </View>
                ) : (
                  <View style={goalCardStyles.actionsContainer}>
                    <TouchableOpacity
                      style={[goalCardStyles.primaryButton, isPaused && goalCardStyles.primaryButtonDisabled]}
                      onPress={() => {
                        setSelectedGoalForContribution(goal);
                        setContributionModalVisible(true);
                      }}
                      disabled={isPaused}
                    >
                      <Plus size={16} color="#fff" />
                      <Text style={goalCardStyles.primaryButtonText}>Add Money</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={goalCardStyles.secondaryButton}
                      onPress={() => handleToggleGoalStatus(goal)}
                    >
                      {isPaused ? <Play size={16} color="#2e7d32" /> : <Pause size={16} color="#f39c12" />}
                      <Text style={[goalCardStyles.secondaryButtonText, isPaused && { color: '#2e7d32' }]}>
                        {isPaused ? 'Resume' : 'Pause'}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={goalCardStyles.aiButton}
                      onPress={() => handleGetAdvice(goal)}
                    >
                      <Brain size={16} color="#034a67" />
                      <Text style={goalCardStyles.aiButtonText}>AI Advice</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })
        )}
      </View>

      {/* AI Suggested New Goals - Premium Design */}
      {insights && insights.suggested_new_goals && insights.suggested_new_goals.length > 0 ? (
        <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
          {/* Section Header */}
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "#034a67", justifyContent: "center", alignItems: "center" }}>
              <Sparkles size={18} color="#fff" />
            </View>
            <View style={{ marginLeft: 10 }}>
              <Text style={{ fontSize: 16, fontWeight: "700", color: "#1a1a1a" }}>AI Recommended Goals</Text>
              <Text style={{ fontSize: 12, color: "#666" }}>Personalized suggestions based on your profile</Text>
            </View>
          </View>

          {/* Suggested Goals Cards - Horizontal Scroll */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -16, paddingHorizontal: 16 }}>
            {insights.suggested_new_goals.map((suggestion, index) => {
              const goalIcon = GOAL_TYPES.find(t => t.value === suggestion.goal_type)?.icon || '🎯';
              const priorityColor = suggestion.priority === 'HIGH' ? '#e74c3c' : suggestion.priority === 'MEDIUM' ? '#f59e0b' : '#2e7d32';
              const priorityBg = suggestion.priority === 'HIGH' ? '#fef2f2' : suggestion.priority === 'MEDIUM' ? '#fffbeb' : '#f0fdf4';

              return (
                <View key={index} style={{
                  width: 280,
                  backgroundColor: '#fff',
                  borderRadius: 16,
                  marginRight: 12,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.08,
                  shadowRadius: 8,
                  elevation: 3,
                  overflow: 'hidden',
                }}>
                  {/* Card Header with Gradient */}
                  <View style={{
                    backgroundColor: '#034a67',
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                    <View style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                      <Text style={{ fontSize: 22 }}>{goalIcon}</Text>
                    </View>
                    <View style={{ marginLeft: 12, flex: 1 }}>
                      <Text style={{ color: '#fff', fontSize: 15, fontWeight: '700' }}>{suggestion.name}</Text>
                      <View style={{
                        backgroundColor: priorityBg,
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 10,
                        alignSelf: 'flex-start',
                        marginTop: 4,
                      }}>
                        <Text style={{ color: priorityColor, fontSize: 10, fontWeight: '700' }}>{suggestion.priority} PRIORITY</Text>
                      </View>
                    </View>
                  </View>

                  {/* Card Body */}
                  <View style={{ padding: 16 }}>
                    {/* Target Amount */}
                    <View style={{ marginBottom: 12 }}>
                      <Text style={{ fontSize: 11, color: '#888', fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5 }}>Target Amount</Text>
                      <Text style={{ fontSize: 22, fontWeight: '800', color: '#1a1a1a', marginTop: 2 }}>₹{suggestion.target_amount.toLocaleString('en-IN')}</Text>
                    </View>

                    {/* Stats Row */}
                    <View style={{ flexDirection: 'row', marginBottom: 14 }}>
                      <View style={{ flex: 1, backgroundColor: '#f8f9fa', borderRadius: 10, padding: 10, marginRight: 8 }}>
                        <Text style={{ fontSize: 10, color: '#666', fontWeight: '500' }}>Duration</Text>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#034a67' }}>{suggestion.suggested_duration_months} months</Text>
                      </View>
                      <View style={{ flex: 1, backgroundColor: '#f8f9fa', borderRadius: 10, padding: 10 }}>
                        <Text style={{ fontSize: 10, color: '#666', fontWeight: '500' }}>Monthly</Text>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#2e7d32' }}>₹{suggestion.monthly_saving_required.toLocaleString('en-IN')}</Text>
                      </View>
                    </View>

                    {/* Reason */}
                    <Text style={{ fontSize: 12, color: '#555', lineHeight: 18 }} numberOfLines={3}>{suggestion.reason}</Text>

                    {/* Action Button */}
                    <TouchableOpacity
                      style={{
                        backgroundColor: '#034a67',
                        paddingVertical: 12,
                        borderRadius: 10,
                        marginTop: 14,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      onPress={() => {
                        // Pre-fill the create goal modal with suggestion data
                        setNewGoalName(suggestion.name);
                        setNewGoalTarget(suggestion.target_amount.toString());
                        setNewGoalType(suggestion.goal_type);
                        setNewGoalPriority(suggestion.priority);
                        // Calculate deadline based on suggested duration
                        const deadline = new Date();
                        deadline.setMonth(deadline.getMonth() + suggestion.suggested_duration_months);
                        setNewGoalDeadlineDate(deadline);
                        setNewGoalDeadline(deadline.toISOString().split('T')[0]);
                        setModalVisible(true);
                      }}
                    >
                      <Plus size={16} color="#fff" />
                      <Text style={{ color: '#fff', fontSize: 13, fontWeight: '600', marginLeft: 6 }}>Create This Goal</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      {/* Goal Insights Actions from AI */}
      {insights?.goal_insights && insights.goal_insights.length > 0 ? (
        <View style={{ paddingHorizontal: 16, marginTop: 16, marginBottom: 16 }}>
          <Card style={[styles.card, { backgroundColor: "#f0f8ff" }]}>
            <View style={styles.rowStart}>
              <Sparkles size={16} color="#034a67" />
              <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>Action Items</Text>
            </View>
            {insights.goal_insights
              .filter(i => i.action_items && i.action_items.length > 0)
              .slice(0, 3)
              .map((insight, index) => (
              <View key={index} style={styles.tipRow}>
                <Text style={styles.tipBullet}>•</Text>
                <Text style={styles.tipText}>{insight.action_items[0]}</Text>
              </View>
            ))}
            {insights.goal_insights.filter(i => i.action_items && i.action_items.length > 0).length === 0 && (
              <Text style={[styles.grayText, { marginTop: 8 }]}>
                No action items available. Keep contributing to your goals!
              </Text>
            )}
          </Card>
        </View>
      ) : insights && !loadingInsights ? (
        <View style={{ paddingHorizontal: 16, marginTop: 16, marginBottom: 16 }}>
          <Card style={[styles.card, { backgroundColor: "#f0f8ff" }]}>
            <View style={styles.rowStart}>
              <Sparkles size={16} color="#034a67" />
              <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>Action Items</Text>
            </View>
            <Text style={[styles.grayText, { marginTop: 8 }]}>
              No action items yet. Create goals to get personalized recommendations.
            </Text>
          </Card>
        </View>
      ) : null}

      {/* Saving Tips from AI */}
      {insights?.saving_tips && insights.saving_tips.length > 0 ? (
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <Card style={[styles.card, { backgroundColor: "#fff8e5", borderColor: "#f1c40f33" }]}>
            <View style={styles.rowStart}>
              <Lightbulb size={16} color="#f39c12" />
              <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>Saving Tips</Text>
            </View>
            {insights.saving_tips.map((tip, index) => (
              <View key={index} style={styles.tipRow}>
                <Text style={styles.tipBullet}>💡</Text>
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </Card>
        </View>
      ) : null}

      {/* AI Advice Modal */}
      <Portal>
        <Modal
          visible={adviceModalVisible}
          onDismiss={() => {
            setAdviceModalVisible(false);
            setSelectedGoalForAdvice(null);
            dispatch(clearGoalAdvice());
          }}
          contentContainerStyle={[styles.modalContainer, { maxHeight: "85%" }]}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.rowStart}>
              <Brain size={24} color="#034a67" />
              <Text style={[styles.modalTitle, { marginLeft: 8, marginBottom: 0 }]}>
                AI Advice for "{selectedGoalForAdvice?.name}"
              </Text>
            </View>

            {loadingAdvice ? (
              <View style={{ alignItems: "center", padding: 24 }}>
                <ActivityIndicator size="large" color="#034a67" />
                <Text style={[styles.grayText, { marginTop: 12 }]}>Getting personalized advice...</Text>
              </View>
            ) : selectedGoalAdvice ? (
              <>
                {/* AI Advice - Main message */}
                {selectedGoalAdvice.ai_advice ? (
                  <View style={[styles.adviceSection, { backgroundColor: "#e3f2fd" }]}>
                    <Text style={styles.adviceSectionTitle}>🤖 AI Advice</Text>
                    <Text style={styles.adviceText}>{selectedGoalAdvice.ai_advice}</Text>
                  </View>
                ) : null}

                {/* Achievability Status */}
                {selectedGoalAdvice.recommendation && (
                  <View style={[styles.adviceSection, {
                    backgroundColor: selectedGoalAdvice.recommendation.is_achievable ? "#e6f2e7" : "#fff3e0"
                  }]}>
                    <View style={styles.rowStart}>
                      {selectedGoalAdvice.recommendation.is_achievable ? (
                        <CheckCircle size={20} color="#2e7d32" />
                      ) : (
                        <AlertTriangle size={20} color="#f39c12" />
                      )}
                      <Text style={[styles.adviceSectionTitle, { marginLeft: 8, marginBottom: 0 }]}>
                        {selectedGoalAdvice.recommendation.is_achievable ? "Goal is Achievable! ✓" : "Needs Adjustment"}
                      </Text>
                    </View>
                    {typeof selectedGoalAdvice.recommendation.confidence_score === 'number' && (
                      <View style={{ marginTop: 8 }}>
                        <Text style={styles.grayText}>
                          Confidence: {Math.round(selectedGoalAdvice.recommendation.confidence_score * 100)}%
                        </Text>
                        <ProgressBar
                          progress={selectedGoalAdvice.recommendation.confidence_score}
                          color={selectedGoalAdvice.recommendation.confidence_score >= 0.7 ? "#2e7d32" : selectedGoalAdvice.recommendation.confidence_score >= 0.4 ? "#f39c12" : "#e74c3c"}
                          style={{ height: 6, marginTop: 4, borderRadius: 3 }}
                        />
                      </View>
                    )}
                  </View>
                )}

                {/* Recommendation Message */}
                {selectedGoalAdvice.recommendation?.message ? (
                  <View style={styles.adviceSection}>
                    <Text style={styles.adviceSectionTitle}>💡 Recommendation</Text>
                    <Text style={styles.adviceText}>{selectedGoalAdvice.recommendation.message}</Text>
                  </View>
                ) : null}

                {/* Suggested Monthly Saving */}
                {selectedGoalAdvice.recommendation?.suggested_monthly_saving ? (
                  <View style={[styles.adviceSection, { backgroundColor: "#f3e5f5" }]}>
                    <Text style={styles.adviceSectionTitle}>💰 Suggested Monthly Saving</Text>
                    <Text style={[styles.probabilityValue, { color: "#7b1fa2" }]}>
                      ₹{selectedGoalAdvice.recommendation.suggested_monthly_saving.toLocaleString('en-IN', {
                        maximumFractionDigits: 0
                      })}
                    </Text>
                    <Text style={styles.grayText}>per month to reach your goal</Text>
                  </View>
                ) : null}

                {/* Tips */}
                {selectedGoalAdvice.recommendation?.tips && selectedGoalAdvice.recommendation.tips.length > 0 ? (
                  <View style={styles.adviceSection}>
                    <Text style={styles.adviceSectionTitle}>📝 Tips</Text>
                    {selectedGoalAdvice.recommendation.tips.map((tip, idx) => (
                      <View key={idx} style={styles.adviceListItem}>
                        <Lightbulb size={14} color="#f39c12" />
                        <Text style={styles.adviceListText}>{tip}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}

                {/* Adjusted Deadline (if any) */}
                {selectedGoalAdvice.recommendation?.adjusted_deadline ? (
                  <View style={[styles.adviceSection, { backgroundColor: "#fff8e5" }]}>
                    <Text style={styles.adviceSectionTitle}>📅 Suggested New Deadline</Text>
                    <Text style={styles.adviceText}>{selectedGoalAdvice.recommendation.adjusted_deadline}</Text>
                  </View>
                ) : null}

                {/* Legacy fields support - for backward compatibility */}
                {selectedGoalAdvice.personalizedAdvice && !selectedGoalAdvice.ai_advice ? (
                  <View style={styles.adviceSection}>
                    <Text style={styles.adviceSectionTitle}>Personalized Advice</Text>
                    <Text style={styles.adviceText}>{selectedGoalAdvice.personalizedAdvice}</Text>
                  </View>
                ) : null}

                {selectedGoalAdvice.actionItems && selectedGoalAdvice.actionItems.length > 0 ? (
                  <View style={styles.adviceSection}>
                    <Text style={styles.adviceSectionTitle}>Action Items</Text>
                    {selectedGoalAdvice.actionItems.map((item, idx) => (
                      <View key={idx} style={styles.adviceListItem}>
                        <CheckCircle size={14} color="#2e7d32" />
                        <Text style={styles.adviceListText}>{item}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </>
            ) : (
              <Text style={styles.emptyText}>Unable to get advice. Please try again.</Text>
            )}

            <Button
              mode="contained"
              buttonColor="#034a67"
              style={{ marginTop: 16 }}
              onPress={() => {
                setAdviceModalVisible(false);
                setSelectedGoalForAdvice(null);
                dispatch(clearGoalAdvice());
              }}
            >
              Close
            </Button>
          </ScrollView>
        </Modal>
      </Portal>
    </ScrollView>
  );
}

// Premium Modal Styles (separated to avoid TypeScript object literal inference limit)
const premiumStyles = StyleSheet.create({
  premiumModalContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 20,
    maxHeight: "90%" as const,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  premiumModalHeader: {
    backgroundColor: "#034a67",
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center" as const,
  },
  premiumModalIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center" as const,
    alignItems: "center" as const,
    marginBottom: 12,
  },
  premiumModalTitle: {
    fontSize: 20,
    fontWeight: "700" as const,
    color: "#fff",
    marginBottom: 4,
  },
  premiumModalSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center" as const,
  },
  premiumModalContent: {
    padding: 20,
  },
  premiumInputGroup: {
    marginBottom: 20,
  },
  premiumInputLabel: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: "#333",
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  premiumInputContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#e9ecef",
    paddingHorizontal: 14,
  },
  premiumInputPrefix: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#034a67",
    marginRight: 4,
  },
  premiumInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    paddingVertical: 14,
  },
  premiumDateButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#e9ecef",
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  premiumDateText: {
    flex: 1,
    fontSize: 15,
    color: "#333",
    marginLeft: 10,
  },
  premiumTypeGrid: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    marginHorizontal: -4,
  },
  premiumTypeCard: {
    width: "23%" as unknown as number,
    margin: "1%" as unknown as number,
    aspectRatio: 1,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e9ecef",
    justifyContent: "center" as const,
    alignItems: "center" as const,
    padding: 6,
  },
  premiumTypeCardSelected: {
    backgroundColor: "#e8f5e9",
    borderColor: "#2e7d32",
  },
  premiumTypeIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  premiumTypeLabel: {
    fontSize: 9,
    color: "#666",
    textAlign: "center" as const,
    fontWeight: "500" as const,
  },
  premiumTypeLabelSelected: {
    color: "#2e7d32",
    fontWeight: "600" as const,
  },
  premiumPriorityContainer: {
    flexDirection: "row" as const,
    gap: 10,
  },
  premiumPriorityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#f8f9fa",
    borderWidth: 1.5,
    borderColor: "#e9ecef",
    alignItems: "center" as const,
  },
  premiumPriorityButtonSelected: {
    borderColor: "transparent",
  },
  premiumPriorityText: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "#666",
    letterSpacing: 0.5,
  },
  premiumModalActions: {
    flexDirection: "row" as const,
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  premiumCancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    alignItems: "center" as const,
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  premiumCancelText: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: "#666",
  },
  premiumCreateButton: {
    flex: 2,
    flexDirection: "row" as const,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#2e7d32",
    alignItems: "center" as const,
    justifyContent: "center" as const,
    gap: 6,
  },
  premiumCreateText: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: "#fff",
  },
});

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  loadingText: { marginTop: 12, fontSize: 14, color: "#666" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  headerTitle: { fontSize: 18, color: "#034a67", fontWeight: "600" },
  headerSubtitle: { fontSize: 12, color: "#666" },
  card: { padding: 12, marginBottom: 12 },
  pausedCard: { opacity: 0.7, backgroundColor: "#f5f5f5" },
  rowStart: { flexDirection: "row", alignItems: "flex-start" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  aiText: { fontSize: 12, color: "#034a67" },
  sectionTitle: { fontSize: 14, color: "#034a67", fontWeight: "600" },
  grayText: { fontSize: 12, color: "#666" },
  greenText: { fontSize: 12, color: "#2e7d32", fontWeight: "600" },
  blueText: { fontSize: 12, color: "#034a67", fontWeight: "600" },
  warningText: { fontSize: 12, color: "#f39c12", fontWeight: "600" },
  goalIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#2e7d32", justifyContent: "center", alignItems: "center" },
  pausedIcon: { backgroundColor: "#999" },
  goalIconText: { fontSize: 20 },
  goalTitle: { fontSize: 14, color: "#034a67", fontWeight: "600" },
  typeBadge: { borderWidth: 1, borderColor: "#034a6733", marginRight: 6 },
  pausedBadge: { borderColor: "#99999933" },
  statusBadge: { marginRight: 6 },
  pausedStatusBadge: { backgroundColor: "#f39c12" },
  completedBadge: { backgroundColor: "#2e7d32" },
  modalContainer: { backgroundColor: "white", padding: 16, marginHorizontal: 16, borderRadius: 12, maxHeight: "80%" },
  modalTitle: { fontSize: 16, fontWeight: "600", color: "#034a67", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 6, marginBottom: 8 },
  datePickerButton: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  inputLabel: { fontSize: 12, color: "#666", marginBottom: 4 },
  emptyText: { fontSize: 14, color: "#666", textAlign: "center", padding: 20 },
  completedBanner: { backgroundColor: "#e6f2e7", borderRadius: 8, padding: 12, alignItems: "center" },
  completedText: { fontSize: 14, color: "#2e7d32", fontWeight: "600" },
  // AI Health Score styles
  healthScoreCard: { backgroundColor: "#f8fafc", borderColor: "#034a6720" },
  healthBadge: { width: 48, height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center" },
  healthBadgeText: { fontSize: 18, fontWeight: "bold", color: "white" },
  healthStatusText: { fontSize: 12, fontWeight: "600", marginTop: 4 },
  healthStat: { flexDirection: "row", alignItems: "center" },
  healthStatText: { fontSize: 11, color: "#666", marginLeft: 4 },
  // Goal insight styles
  insightBox: { backgroundColor: "#f8f9fa", borderLeftWidth: 3, borderRadius: 4, padding: 8, marginTop: 8 },
  insightStatus: { fontSize: 11, fontWeight: "600", marginLeft: 4 },
  insightText: { fontSize: 11, color: "#666", marginTop: 4 },
  // Advice button
  adviceButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 8, marginTop: 8, backgroundColor: "#f0f8ff", borderRadius: 6 },
  adviceButtonText: { fontSize: 12, color: "#034a67", marginLeft: 6, fontWeight: "500" },
  // Suggestion card styles
  suggestionCard: { width: 160, padding: 12, marginRight: 12, marginBottom: 8, backgroundColor: "#fff" },
  suggestionIcon: { fontSize: 24, marginBottom: 4 },
  suggestionName: { fontSize: 13, fontWeight: "600", color: "#034a67", marginBottom: 4 },
  suggestionAmount: { fontSize: 12, color: "#2e7d32", fontWeight: "600", marginBottom: 4 },
  suggestionReason: { fontSize: 10, color: "#666", marginBottom: 8 },
  suggestionPriority: { alignSelf: "flex-start", backgroundColor: "#034a67" },
  // Saving tips styles
  tipRow: { flexDirection: "row", marginTop: 8 },
  tipBullet: { fontSize: 12, color: "#034a67", marginRight: 8 },
  tipText: { fontSize: 12, color: "#666", flex: 1 },
  // Advice modal styles
  adviceSection: { backgroundColor: "#f8f9fa", borderRadius: 8, padding: 12, marginTop: 12 },
  adviceSectionTitle: { fontSize: 13, fontWeight: "600", color: "#034a67", marginBottom: 8 },
  adviceText: { fontSize: 12, color: "#333", lineHeight: 18 },
  adviceListItem: { flexDirection: "row", alignItems: "flex-start", marginTop: 6 },
  adviceListText: { fontSize: 12, color: "#333", marginLeft: 8, flex: 1 },
  probabilityValue: { fontSize: 24, fontWeight: "bold", color: "#034a67" },
});

// Premium Goal Card Styles (separated to avoid TypeScript object literal inference limit)
const goalCardStyles = StyleSheet.create({
  // Empty state
  emptyStateContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 32,
    alignItems: "center" as const,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 16,
  },
  emptyStateIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e8f4f8",
    justifyContent: "center" as const,
    alignItems: "center" as const,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: "700" as const,
    color: "#034a67",
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center" as const,
    marginBottom: 20,
    lineHeight: 20,
  },
  emptyStateButton: {
    flexDirection: "row" as const,
    backgroundColor: "#034a67",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center" as const,
  },
  emptyStateButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600" as const,
    marginLeft: 8,
  },
  // Card container
  cardContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    overflow: "hidden" as const,
  },
  cardContainerPaused: {
    opacity: 0.85,
  },
  priorityStrip: {
    height: 4,
    width: "100%",
  },
  // Card header
  cardHeader: {
    flexDirection: "row" as const,
    padding: 16,
    paddingBottom: 12,
    alignItems: "flex-start" as const,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#e8f4f8",
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  iconContainerPaused: {
    backgroundColor: "#f0f0f0",
  },
  iconText: {
    fontSize: 24,
  },
  headerContent: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 6,
  },
  goalName: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: "#1a1a1a",
    flex: 1,
    marginRight: 8,
  },
  goalNamePaused: {
    color: "#888",
  },
  progressBadge: {
    backgroundColor: "#e8f4f8",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  progressBadgeCompleted: {
    backgroundColor: "#e6f4ea",
  },
  progressBadgeText: {
    fontSize: 13,
    fontWeight: "700" as const,
    color: "#034a67",
  },
  progressBadgeTextCompleted: {
    color: "#2e7d32",
  },
  metaRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    flexWrap: "wrap" as const,
    gap: 8,
  },
  metaItem: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  metaText: {
    fontSize: 12,
    color: "#888",
    marginLeft: 4,
  },
  typePill: {
    backgroundColor: "#034a6715",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typePillPaused: {
    backgroundColor: "#88888815",
  },
  typePillText: {
    fontSize: 10,
    fontWeight: "600" as const,
    color: "#034a67",
    textTransform: "uppercase" as const,
  },
  typePillTextPaused: {
    color: "#888",
  },
  pausedPill: {
    flexDirection: "row" as const,
    backgroundColor: "#f39c1220",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignItems: "center" as const,
  },
  pausedPillText: {
    fontSize: 10,
    fontWeight: "600" as const,
    color: "#f39c12",
    marginLeft: 4,
  },
  // Action icons
  actionIcons: {
    flexDirection: "row" as const,
    gap: 4,
  },
  actionIconButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
  },
  // Progress section
  progressSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "#e8e8e8",
    borderRadius: 4,
    overflow: "hidden" as const,
    marginBottom: 12,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2e7d32",
    borderRadius: 4,
  },
  progressBarFillPaused: {
    backgroundColor: "#999",
  },
  progressBarFillCompleted: {
    backgroundColor: "#2e7d32",
  },
  amountRow: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
  },
  amountItem: {
    flex: 1,
    alignItems: "center" as const,
  },
  amountDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#e8e8e8",
  },
  amountLabel: {
    fontSize: 10,
    color: "#888",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  amountValue: {
    fontSize: 14,
    fontWeight: "700" as const,
    color: "#1a1a1a",
  },
  amountRemaining: {
    color: "#034a67",
  },
  // Insight container
  insightContainer: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
  },
  insightHeader: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    marginBottom: 6,
  },
  insightTitle: {
    fontSize: 12,
    fontWeight: "600" as const,
    marginLeft: 6,
  },
  insightMessage: {
    fontSize: 12,
    color: "#666",
    lineHeight: 18,
  },
  insightAction: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#e8e8e8",
  },
  insightActionText: {
    fontSize: 12,
    color: "#2e7d32",
    fontWeight: "500" as const,
    marginLeft: 6,
    flex: 1,
  },
  // Completed banner
  completedBanner: {
    flexDirection: "row" as const,
    backgroundColor: "#e6f4ea",
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 14,
    borderRadius: 10,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  completedText: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: "#2e7d32",
    marginLeft: 8,
  },
  // Actions container
  actionsContainer: {
    flexDirection: "row" as const,
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  primaryButton: {
    flex: 1,
    flexDirection: "row" as const,
    backgroundColor: "#034a67",
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  primaryButtonDisabled: {
    backgroundColor: "#ccc",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600" as const,
    marginLeft: 6,
  },
  secondaryButton: {
    flexDirection: "row" as const,
    backgroundColor: "#f8f9fa",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    borderWidth: 1,
    borderColor: "#e8e8e8",
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: "#f39c12",
    marginLeft: 6,
  },
  aiButton: {
    flexDirection: "row" as const,
    backgroundColor: "#e8f4f8",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  aiButtonText: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: "#034a67",
    marginLeft: 6,
  },
});
