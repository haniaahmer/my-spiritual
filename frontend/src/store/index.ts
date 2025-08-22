import { configureStore } from '@reduxjs/toolkit';
import zikrReducer from './slices/zikrSlice';
import authReducer from './slices/authSlice';
import prayerReducer from './slices/prayerSlice';

export const store = configureStore({
  reducer: {
    zikr: zikrReducer,
    auth: authReducer,
    prayer: prayerReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'zikr/fetchZikrs/pending', 
          'zikr/fetchZikrs/fulfilled', 
          'zikr/fetchZikrs/rejected',
          'prayer/fetchTodayLog/pending',
          'prayer/fetchTodayLog/fulfilled',
          'prayer/fetchTodayLog/rejected',
          'prayer/logPrayer/pending',
          'prayer/logPrayer/fulfilled',
          'prayer/logPrayer/rejected',
          'prayer/markAsQadha/pending',
          'prayer/markAsQadha/fulfilled',
          'prayer/markAsQadha/rejected',
          'prayer/fetchStats/pending',
          'prayer/fetchStats/fulfilled',
          'prayer/fetchStats/rejected',
          'prayer/fetchLogs/pending',
          'prayer/fetchLogs/fulfilled',
          'prayer/fetchLogs/rejected',
          'prayer/fetchQadha/pending',
          'prayer/fetchQadha/fulfilled',
          'prayer/fetchQadha/rejected',
        ],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 