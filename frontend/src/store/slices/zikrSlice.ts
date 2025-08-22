import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { zikrApi } from '../../services/zikrApi';

// Types
export interface Zikr {
  _id: string;
  userId: string;
  name: string;
  count: number;
  savedCounts: number[];
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface ZikrState {
  zikrs: Zikr[];
  totalToday: number;
  loading: boolean;
  error: string | null;
  searchTerm: string;
}

const initialState: ZikrState = {
  zikrs: [],
  totalToday: 0,
  loading: false,
  error: null,
  searchTerm: '',
};

// Async thunks
export const fetchZikrs = createAsyncThunk(
  'zikr/fetchZikrs',
  async (_, { rejectWithValue }) => {
    try {
      const data = await zikrApi.getZikrs();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch zikrs');
    }
  }
);

export const addZikr = createAsyncThunk(
  'zikr/addZikr',
  async (name: string, { rejectWithValue }) => {
    try {
      const data = await zikrApi.addZikr(name);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to add zikr');
    }
  }
);

export const incrementZikr = createAsyncThunk(
  'zikr/incrementZikr',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await zikrApi.incrementZikr(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to increment zikr');
    }
  }
);

export const decrementZikr = createAsyncThunk(
  'zikr/decrementZikr',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await zikrApi.decrementZikr(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to decrement zikr');
    }
  }
);

export const resetZikr = createAsyncThunk(
  'zikr/resetZikr',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await zikrApi.resetZikr(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to reset zikr');
    }
  }
);

export const saveZikr = createAsyncThunk(
  'zikr/saveZikr',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await zikrApi.saveZikr(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to save zikr');
    }
  }
);

export const deleteZikr = createAsyncThunk(
  'zikr/deleteZikr',
  async (id: string, { rejectWithValue }) => {
    try {
      await zikrApi.deleteZikr(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete zikr');
    }
  }
);

export const fetchTotalToday = createAsyncThunk(
  'zikr/fetchTotalToday',
  async (_, { rejectWithValue }) => {
    try {
      const data = await zikrApi.getTotalToday();
      return data.totalToday;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch total today');
    }
  }
);

// Slice
const zikrSlice = createSlice({
  name: 'zikr',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch zikrs
    builder
      .addCase(fetchZikrs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchZikrs.fulfilled, (state, action) => {
        state.loading = false;
        state.zikrs = action.payload;
      })
      .addCase(fetchZikrs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Add zikr
    builder
      .addCase(addZikr.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addZikr.fulfilled, (state, action) => {
        state.loading = false;
        state.zikrs.unshift(action.payload);
      })
      .addCase(addZikr.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Increment zikr
    builder
      .addCase(incrementZikr.fulfilled, (state, action) => {
        const index = state.zikrs.findIndex(z => z._id === action.payload._id);
        if (index !== -1) {
          state.zikrs[index] = action.payload;
        }
      });

    // Decrement zikr
    builder
      .addCase(decrementZikr.fulfilled, (state, action) => {
        const index = state.zikrs.findIndex(z => z._id === action.payload._id);
        if (index !== -1) {
          state.zikrs[index] = action.payload;
        }
      });

    // Reset zikr
    builder
      .addCase(resetZikr.fulfilled, (state, action) => {
        const index = state.zikrs.findIndex(z => z._id === action.payload._id);
        if (index !== -1) {
          state.zikrs[index] = action.payload;
        }
      });

    // Save zikr
    builder
      .addCase(saveZikr.fulfilled, (state, action) => {
        const index = state.zikrs.findIndex(z => z._id === action.payload._id);
        if (index !== -1) {
          state.zikrs[index] = action.payload;
        }
      });

    // Delete zikr
    builder
      .addCase(deleteZikr.fulfilled, (state, action) => {
        state.zikrs = state.zikrs.filter(z => z._id !== action.payload);
      });

    // Fetch total today
    builder
      .addCase(fetchTotalToday.fulfilled, (state, action) => {
        state.totalToday = action.payload;
      });
  },
});

export const { setSearchTerm, clearError } = zikrSlice.actions;
export default zikrSlice.reducer; 