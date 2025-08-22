import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import * as prayerApi from '../../services/prayerApi';
import { RootState } from '../store';

// Types
interface Prayer {
  completed: boolean;
  qadha: boolean;
  time: string;
  note: string;
}

interface PrayerLog {
  _id: string;
  userId: string;
  date: string;
  prayers: {
    fajr: Prayer;
    dhuhr: Prayer;
    asr: Prayer;
    maghrib: Prayer;
    isha: Prayer;
  };
  streakCount: number;
  totalCompleted: number;
  totalQadha: number;
  dailyGoal: number;
  notes: string;
  completionPercentage: number;
  completedToday: number;
  qadhaToday: number;
}

interface PrayerStats {
  currentStreak: number;
  totalCompleted: number;
  totalQadha: number;
  weeklyAverage: number;
  qadhaLogs: PrayerLog[];
}

interface PrayerState {
  todayLog: PrayerLog | null;
  stats: PrayerStats | null;
  logsByRange: Record<string, PrayerLog[]>;
  qadhaLogs: PrayerLog[];
  loading: boolean;
  error: string | null;
  loadingRanges: Record<string, boolean>;
}

const initialState: PrayerState = {
  todayLog: null,
  stats: null,
  logsByRange: {},
  qadhaLogs: [],
  loading: false,
  error: null,
  loadingRanges: {},
};

// Helper functions
const getRangeKey = (start: string, end: string) => `${start}_${end}`;

const getMonthRange = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  return {
    start: first.toISOString().split('T')[0],
    end: last.toISOString().split('T')[0],
  };
};

// Type for API error responses
interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message: string;
}

// Async thunks
export const fetchTodayPrayerLog = createAsyncThunk(
  'prayer/fetchTodayLog',
  async (_, { rejectWithValue }) => {
    try {
      const response = await prayerApi.getTodayPrayerLog();
      return response.data;
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const logPrayer = createAsyncThunk(
  'prayer/logPrayer',
  async (
    { date, prayerName, time, note }: { date: string; prayerName: string; time?: string; note?: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await prayerApi.logPrayer(date, prayerName, time, note);
      return response.data;
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const markPrayerAsQadha = createAsyncThunk(
  'prayer/markAsQadha',
  async (
    { date, prayerName, reason }: { date: string; prayerName: string; reason?: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await prayerApi.markPrayerAsQadha(date, prayerName, reason);
      return response.data;
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchPrayerStats = createAsyncThunk(
  'prayer/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await prayerApi.getPrayerStats();
      return response.data;
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchPrayerLogs = createAsyncThunk(
  'prayer/fetchPrayerLogs',
  async ({ startDate, endDate }: { startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const response = await prayerApi.getPrayerLogs(startDate, endDate);
      return { logs: response.data, startDate, endDate };
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchMonthlyPrayerLogs = createAsyncThunk(
  'prayer/fetchMonthlyLogs',
  async (date: Date, { rejectWithValue }) => {
    try {
      const { start, end } = getMonthRange(date);
      const response = await prayerApi.getPrayerLogs(start, end);
      return { data: response.data, startDate: start, endDate: end };
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchQadhaPrayers = createAsyncThunk(
  'prayer/fetchQadha',
  async (_, { rejectWithValue }) => {
    try {
      const response = await prayerApi.getQadhaPrayers();
      return response.data;
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Slice
const prayerSlice = createSlice({
  name: 'prayer',
  initialState,
  reducers: {
    clearPrayerState: (state) => {
      Object.assign(state, initialState);
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateTodayLog: (state, action: PayloadAction<Partial<PrayerLog>>) => {
      if (state.todayLog) {
        state.todayLog = { ...state.todayLog, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchTodayPrayerLog
      .addCase(fetchTodayPrayerLog.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodayPrayerLog.fulfilled, (state, action) => {
        state.loading = false;
        state.todayLog = action.payload;
      })
      .addCase(fetchTodayPrayerLog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to fetch today\'s prayer log';
      })

      // logPrayer
      .addCase(logPrayer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logPrayer.fulfilled, (state, action) => {
        state.loading = false;
        state.todayLog = action.payload;
        if (state.stats) {
          state.stats.currentStreak = action.payload.streakCount;
          state.stats.totalCompleted = action.payload.totalCompleted;
        }
      })
      .addCase(logPrayer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to log prayer';
      })

      // markPrayerAsQadha
      .addCase(markPrayerAsQadha.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markPrayerAsQadha.fulfilled, (state, action) => {
        state.loading = false;
        state.todayLog = action.payload;
        if (state.stats) {
          state.stats.totalQadha = action.payload.totalQadha;
        }
      })
      .addCase(markPrayerAsQadha.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to mark prayer as qadha';
      })

      // fetchPrayerStats
      .addCase(fetchPrayerStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPrayerStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchPrayerStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to fetch prayer stats';
      })

      // fetchPrayerLogs
      .addCase(fetchPrayerLogs.pending, (state, action) => {
        const { startDate, endDate } = action.meta.arg;
        const key = getRangeKey(startDate, endDate);
        state.loadingRanges[key] = true;
        state.error = null;
      })
      .addCase(fetchPrayerLogs.fulfilled, (state, action) => {
        const key = getRangeKey(action.payload.startDate, action.payload.endDate);
        state.logsByRange[key] = action.payload.logs;
        state.loadingRanges[key] = false;
      })
      .addCase(fetchPrayerLogs.rejected, (state, action) => {
        const { startDate, endDate } = action.meta.arg;
        const key = getRangeKey(startDate, endDate);
        state.loadingRanges[key] = false;
        state.error = action.payload as string || 'Failed to fetch prayer logs';
      })

      // fetchMonthlyPrayerLogs
      .addCase(fetchMonthlyPrayerLogs.pending, (state, action) => {
        const { start, end } = getMonthRange(action.meta.arg);
        const key = getRangeKey(start, end);
        state.loadingRanges[key] = true;
        state.error = null;
      })
      .addCase(fetchMonthlyPrayerLogs.fulfilled, (state, action) => {
        const key = getRangeKey(action.payload.startDate, action.payload.endDate);
        state.logsByRange[key] = action.payload.data;
        state.loadingRanges[key] = false;
      })
      .addCase(fetchMonthlyPrayerLogs.rejected, (state, action) => {
        const { start, end } = getMonthRange(action.meta.arg);
        const key = getRangeKey(start, end);
        state.loadingRanges[key] = false;
        state.error = action.payload as string || 'Failed to fetch monthly prayer logs';
      })

      // fetchQadhaPrayers
      .addCase(fetchQadhaPrayers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQadhaPrayers.fulfilled, (state, action) => {
        state.loading = false;
        state.qadhaLogs = action.payload;
      })
      .addCase(fetchQadhaPrayers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to fetch qadha prayers';
      });
  },
});

export const { clearPrayerState, setError, clearError, updateTodayLog } = prayerSlice.actions;

// Selectors
export const selectPrayerState = (state: RootState) => state.prayer;
export const selectTodayLog = (state: RootState) => state.prayer.todayLog;
export const selectPrayerStats = (state: RootState) => state.prayer.stats;
export const selectQadhaLogs = (state: RootState) => state.prayer.qadhaLogs;
export const selectLoading = (state: RootState) => state.prayer.loading;
export const selectError = (state: RootState) => state.prayer.error;

export const selectLogsByRange = (state: RootState, start: string, end: string) => {
  const key = getRangeKey(start, end);
  return state.prayer.logsByRange[key] || [];
};

export const selectMonthlyLogs = (state: RootState, date: Date) => {
  const { start, end } = getMonthRange(date);
  return selectLogsByRange(state, start, end);
};

export const selectIsRangeLoading = (state: RootState, start: string, end: string) => {
  const key = getRangeKey(start, end);
  return state.prayer.loadingRanges[key] || false;
};

export default prayerSlice.reducer;