import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useRef } from 'react';
import { RootState, AppDispatch } from '@/store';
import {
  fetchTodayPrayerLog,
  logPrayer,
  markPrayerAsQadha,
  fetchPrayerStats,
  fetchPrayerLogs,
  fetchQadhaPrayers,
  fetchMonthlyPrayerLogs,
  clearPrayerState,
} from '@/store/slices/prayerSlice';

// ✅ Manual API fetch (non-Redux)
const fetchMonthlyLogsRaw = async (month: string) => {
  const token = localStorage.getItem("token");
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/api/prayers/monthly?month=${month}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  if (!response.ok) throw new Error("Failed to fetch monthly logs");
  return response.json();
};

// 🔑 Utility to generate logsByRange key
const getRangeKey = (start: string, end: string) => `${start}_${end}`;

export const usePrayer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    todayLog,
    stats,
    qadhaLogs,
    logsByRange,
    loading,
    error,
  } = useSelector((state: RootState) => state.prayer);

  const lastFetchRef = useRef<number>(0);
  const fetchedRanges = useRef<Set<string>>(new Set());

  // ✅ Debounce helper
  const debouncedFetch = useCallback((fetchFunction: () => void, delay = 1000) => {
    const now = Date.now();
    if (now - lastFetchRef.current > delay) {
      lastFetchRef.current = now;
      fetchFunction();
    }
  }, []);

  const fetchToday = useCallback(() => {
    debouncedFetch(() => dispatch(fetchTodayPrayerLog()));
  }, [dispatch, debouncedFetch]);

  const fetchStats = useCallback(() => {
    debouncedFetch(() => dispatch(fetchPrayerStats()));
  }, [dispatch, debouncedFetch]);

  const fetchQadha = useCallback(() => {
    debouncedFetch(() => dispatch(fetchQadhaPrayers()));
  }, [dispatch, debouncedFetch]);

  // ✅ Prevent repeat fetches using fetchedRanges ref
const fetchLogs = useCallback((startDate: string, endDate: string) => {
  const key = getRangeKey(startDate, endDate);

  if (logsByRange?.[key]?.length > 0) return;
  if (fetchedRanges.current.has(key)) return;

  fetchedRanges.current.add(key);
  dispatch (fetchPrayerLogs({ startDate, endDate }))
    .finally(() => fetchedRanges.current.delete(key));
}, [dispatch, logsByRange]);

  const fetchMonthlyLogs = useCallback((date: Date) =>
    dispatch(fetchMonthlyPrayerLogs(date)), [dispatch]);

  const logPrayerAction = useCallback((date: string, prayerName: string, time?: string, note?: string) =>
    dispatch(logPrayer({ date, prayerName, time, note })), [dispatch]);

  const markAsQadha = useCallback((date: string, prayerName: string, reason?: string) =>
    dispatch(markPrayerAsQadha({ date, prayerName, reason })), [dispatch]);

  const clearState = useCallback(() => dispatch(clearPrayerState()), [dispatch]);

  return {
    // Redux state
    todayLog,
    stats,
    qadhaLogs,
    logsByRange,
    loading,
    error,

    // Actions
    fetchToday,
    fetchStats,
    fetchQadha,
    fetchLogs,
    fetchMonthlyLogs,       // Redux
    fetchMonthlyLogsRaw,    // Manual API
    logPrayer: logPrayerAction,
    markAsQadha,
    clearState,
  };
};
