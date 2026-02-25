import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  goalsApi,
  aiAdvisorApi,
  Goal,
  GoalsSummary,
  CreateGoalRequest,
  UpdateGoalRequest,
  AddContributionRequest,
  Contribution,
  GoalStatus,
  GoalInsightsResponse,
  GoalAdviceResponse,
  GoalRecommendationRequest,
} from '../../services/api';

// Goals state interface
export interface GoalsState {
  goals: Goal[];
  summary: GoalsSummary | null;
  selectedGoal: Goal | null;
  contributions: Contribution[];
  loading: boolean;
  refreshing: boolean;
  creating: boolean;
  updating: boolean;
  error: string | null;
  lastFetched: number | null;
  // AI Insights state
  insights: GoalInsightsResponse | null;
  loadingInsights: boolean;
  insightsError: string | null;
  selectedGoalAdvice: GoalAdviceResponse | null;
  loadingAdvice: boolean;
}

// Initial state
const initialState: GoalsState = {
  goals: [],
  summary: null,
  selectedGoal: null,
  contributions: [],
  loading: false,
  refreshing: false,
  creating: false,
  updating: false,
  error: null,
  lastFetched: null,
  // AI Insights initial state
  insights: null,
  loadingInsights: false,
  insightsError: null,
  selectedGoalAdvice: null,
  loadingAdvice: false,
};

// Async thunks
export const fetchGoals = createAsyncThunk(
  'goals/fetchGoals',
  async (status: GoalStatus | undefined, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] fetchGoals - Request:', { status });
      const goals = await goalsApi.getGoals(status);
      console.log('[GoalsAPI] fetchGoals - Response:', JSON.stringify(goals, null, 2));
      return goals;
    } catch (error: any) {
      console.error('[GoalsAPI] fetchGoals - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to fetch goals');
    }
  }
);

export const fetchGoalsSummary = createAsyncThunk(
  'goals/fetchGoalsSummary',
  async (_, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] fetchGoalsSummary - Request');
      const summary = await goalsApi.getGoalsSummary();
      console.log('[GoalsAPI] fetchGoalsSummary - Response:', JSON.stringify(summary, null, 2));
      return summary;
    } catch (error: any) {
      console.error('[GoalsAPI] fetchGoalsSummary - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to fetch goals summary');
    }
  }
);

export const fetchGoalById = createAsyncThunk(
  'goals/fetchGoalById',
  async (goalId: string, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] fetchGoalById - Request:', { goalId });
      const goal = await goalsApi.getGoalById(goalId);
      console.log('[GoalsAPI] fetchGoalById - Response:', JSON.stringify(goal, null, 2));
      return goal;
    } catch (error: any) {
      console.error('[GoalsAPI] fetchGoalById - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to fetch goal');
    }
  }
);

export const createGoal = createAsyncThunk(
  'goals/createGoal',
  async (data: CreateGoalRequest, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] createGoal - Request:', JSON.stringify(data, null, 2));
      const goal = await goalsApi.createGoal(data);
      console.log('[GoalsAPI] createGoal - Response:', JSON.stringify(goal, null, 2));
      return goal;
    } catch (error: any) {
      console.error('[GoalsAPI] createGoal - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to create goal');
    }
  }
);

export const updateGoal = createAsyncThunk(
  'goals/updateGoal',
  async ({ goalId, data }: { goalId: string; data: UpdateGoalRequest }, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] updateGoal - Request:', { goalId, data: JSON.stringify(data, null, 2) });
      const goal = await goalsApi.updateGoal(goalId, data);
      console.log('[GoalsAPI] updateGoal - Response:', JSON.stringify(goal, null, 2));
      return goal;
    } catch (error: any) {
      console.error('[GoalsAPI] updateGoal - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to update goal');
    }
  }
);

export const pauseGoal = createAsyncThunk(
  'goals/pauseGoal',
  async ({ goalId, notes }: { goalId: string; notes?: string }, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] pauseGoal - Request:', { goalId, notes });
      const goal = await goalsApi.pauseGoal(goalId, notes);
      console.log('[GoalsAPI] pauseGoal - Response:', JSON.stringify(goal, null, 2));
      return goal;
    } catch (error: any) {
      console.error('[GoalsAPI] pauseGoal - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to pause goal');
    }
  }
);

export const resumeGoal = createAsyncThunk(
  'goals/resumeGoal',
  async (goalId: string, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] resumeGoal - Request:', { goalId });
      const goal = await goalsApi.resumeGoal(goalId);
      console.log('[GoalsAPI] resumeGoal - Response:', JSON.stringify(goal, null, 2));
      return goal;
    } catch (error: any) {
      console.error('[GoalsAPI] resumeGoal - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to resume goal');
    }
  }
);

export const deleteGoal = createAsyncThunk(
  'goals/deleteGoal',
  async (goalId: string, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] deleteGoal - Request:', { goalId });
      await goalsApi.deleteGoal(goalId);
      console.log('[GoalsAPI] deleteGoal - Success');
      return goalId;
    } catch (error: any) {
      console.error('[GoalsAPI] deleteGoal - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to delete goal');
    }
  }
);

export const addContribution = createAsyncThunk(
  'goals/addContribution',
  async ({ goalId, data }: { goalId: string; data: AddContributionRequest }, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] addContribution - Request:', { goalId, data: JSON.stringify(data, null, 2) });
      const contribution = await goalsApi.addContribution(goalId, data);
      console.log('[GoalsAPI] addContribution - Response:', JSON.stringify(contribution, null, 2));
      return { goalId, contribution };
    } catch (error: any) {
      console.error('[GoalsAPI] addContribution - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to add contribution');
    }
  }
);

export const fetchContributions = createAsyncThunk(
  'goals/fetchContributions',
  async (goalId: string, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] fetchContributions - Request:', { goalId });
      const contributions = await goalsApi.getContributions(goalId);
      console.log('[GoalsAPI] fetchContributions - Response:', JSON.stringify(contributions, null, 2));
      return contributions;
    } catch (error: any) {
      console.error('[GoalsAPI] fetchContributions - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to fetch contributions');
    }
  }
);

// AI Insights async thunks
export const fetchGoalInsights = createAsyncThunk(
  'goals/fetchGoalInsights',
  async (useAI: boolean = false, { rejectWithValue }) => {
    try {
      console.log('[GoalsAPI] fetchGoalInsights - Request:', { useAI });
      const insights = useAI
        ? await aiAdvisorApi.getAIGoalInsights()
        : await aiAdvisorApi.getGoalInsights();
      console.log('[GoalsAPI] fetchGoalInsights - Response:', JSON.stringify(insights, null, 2));
      return insights;
    } catch (error: any) {
      console.error('[GoalsAPI] fetchGoalInsights - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to fetch goal insights');
    }
  }
);

export const fetchGoalAdvice = createAsyncThunk(
  'goals/fetchGoalAdvice',
  async (goal: Goal, { rejectWithValue }) => {
    try {
      const request: GoalRecommendationRequest = {
        goal_id: goal.id,
        goal_name: goal.name,
        goal_type: goal.goalType,
        target_amount: goal.targetAmount,
        current_amount: goal.currentAmount,
        deadline: goal.deadline || '',
        priority: goal.priority,
      };
      console.log('[GoalsAPI] fetchGoalAdvice - Request:', JSON.stringify(request, null, 2));
      const advice = await aiAdvisorApi.getAIGoalAdvice(request);
      console.log('[GoalsAPI] fetchGoalAdvice - Response:', JSON.stringify(advice, null, 2));
      return advice;
    } catch (error: any) {
      console.error('[GoalsAPI] fetchGoalAdvice - Error:', error);
      if (error?.sessionExpired) throw error;
      return rejectWithValue(error.message || 'Failed to fetch goal advice');
    }
  }
);

// Goals slice
const goalsSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearGoals: () => initialState,
    setSelectedGoal: (state, action: PayloadAction<Goal | null>) => {
      state.selectedGoal = action.payload;
    },
    clearSelectedGoal: (state) => {
      state.selectedGoal = null;
      state.contributions = [];
    },
    clearInsights: (state) => {
      state.insights = null;
      state.insightsError = null;
    },
    clearGoalAdvice: (state) => {
      state.selectedGoalAdvice = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch goals
    builder
      .addCase(fetchGoals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGoals.fulfilled, (state, action) => {
        state.loading = false;
        state.goals = action.payload;
        state.lastFetched = Date.now();
      })
      .addCase(fetchGoals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Fetch summary
    builder
      .addCase(fetchGoalsSummary.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGoalsSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(fetchGoalsSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Fetch goal by ID
    builder
      .addCase(fetchGoalById.fulfilled, (state, action) => {
        state.selectedGoal = action.payload;
      });

    // Create goal
    builder
      .addCase(createGoal.pending, (state) => {
        state.creating = true;
        state.error = null;
      })
      .addCase(createGoal.fulfilled, (state, action) => {
        state.creating = false;
        state.goals.unshift(action.payload);
      })
      .addCase(createGoal.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload as string;
      });

    // Update goal (including pause/resume)
    builder
      .addCase(updateGoal.pending, (state) => {
        state.updating = true;
      })
      .addCase(updateGoal.fulfilled, (state, action) => {
        state.updating = false;
        const index = state.goals.findIndex(g => g.id === action.payload.id);
        if (index !== -1) {
          state.goals[index] = action.payload;
        }
        if (state.selectedGoal?.id === action.payload.id) {
          state.selectedGoal = action.payload;
        }
      })
      .addCase(updateGoal.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload as string;
      });

    // Pause goal
    builder
      .addCase(pauseGoal.fulfilled, (state, action) => {
        const index = state.goals.findIndex(g => g.id === action.payload.id);
        if (index !== -1) {
          state.goals[index] = action.payload;
        }
      });

    // Resume goal
    builder
      .addCase(resumeGoal.fulfilled, (state, action) => {
        const index = state.goals.findIndex(g => g.id === action.payload.id);
        if (index !== -1) {
          state.goals[index] = action.payload;
        }
      });

    // Delete goal
    builder
      .addCase(deleteGoal.fulfilled, (state, action) => {
        state.goals = state.goals.filter(g => g.id !== action.payload);
        if (state.selectedGoal?.id === action.payload) {
          state.selectedGoal = null;
        }
      });

    // Add contribution
    builder
      .addCase(addContribution.fulfilled, (state, action) => {
        const goal = state.goals.find(g => g.id === action.payload.goalId);
        if (goal) {
          goal.currentAmount += action.payload.contribution.amount;
          goal.progressPercent = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
        }
        if (state.selectedGoal?.id === action.payload.goalId) {
          state.selectedGoal.currentAmount += action.payload.contribution.amount;
          state.selectedGoal.progressPercent = Math.min(
            100,
            (state.selectedGoal.currentAmount / state.selectedGoal.targetAmount) * 100
          );
        }
        state.contributions.unshift(action.payload.contribution);
      });

    // Fetch contributions
    builder
      .addCase(fetchContributions.fulfilled, (state, action) => {
        state.contributions = action.payload;
      });

    // Fetch goal insights
    builder
      .addCase(fetchGoalInsights.pending, (state) => {
        state.loadingInsights = true;
        state.insightsError = null;
      })
      .addCase(fetchGoalInsights.fulfilled, (state, action) => {
        state.loadingInsights = false;
        state.insights = action.payload;
      })
      .addCase(fetchGoalInsights.rejected, (state, action) => {
        state.loadingInsights = false;
        state.insightsError = action.payload as string;
      });

    // Fetch goal advice
    builder
      .addCase(fetchGoalAdvice.pending, (state) => {
        state.loadingAdvice = true;
        state.selectedGoalAdvice = null;
      })
      .addCase(fetchGoalAdvice.fulfilled, (state, action) => {
        state.loadingAdvice = false;
        state.selectedGoalAdvice = action.payload;
      })
      .addCase(fetchGoalAdvice.rejected, (state, action) => {
        state.loadingAdvice = false;
      });
  },
});

export const { clearError, clearGoals, setSelectedGoal, clearSelectedGoal, clearInsights, clearGoalAdvice } = goalsSlice.actions;
export default goalsSlice.reducer;
