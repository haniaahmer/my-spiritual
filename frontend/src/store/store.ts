import { configureStore } from '@reduxjs/toolkit';
import prayerReducer from './slices/prayerSlice';

export const store = configureStore({
  reducer: {
    prayer: prayerReducer,
    // ... other reducers
  },
});

// ✅ This is your RootState
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
