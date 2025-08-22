import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

const prayerApi = axios.create({
  baseURL: `${BASE_URL}/prayer`,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Request logging
let requestCount = 0;

// Token caching
let cachedToken = null;
let tokenLastChecked = 0;
const TOKEN_CACHE_DURATION = 5000;

const getToken = () => {
  const now = Date.now();
  if (cachedToken && (now - tokenLastChecked) < TOKEN_CACHE_DURATION) {
    return cachedToken;
  }
  try {
    cachedToken = localStorage.getItem("token");
    tokenLastChecked = now;
    return cachedToken;
  } catch (error) {
    console.warn("Could not access localStorage:", error);
    return null;
  }
};

export const clearTokenCache = () => {
  cachedToken = null;
  tokenLastChecked = 0;
};

prayerApi.interceptors.request.use((config) => {
  requestCount++;
  console.log(`Prayer API Request #${requestCount}:`, config.method?.toUpperCase(), config.url);
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

prayerApi.interceptors.response.use(
  (response) => {
    console.log(`Prayer API Response #${requestCount}:`, response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error(`Prayer API Error #${requestCount}:`, error?.response?.status, error?.config?.url, error.message);
    if (error.response?.status === 401) {
      clearTokenCache();
      try {
        localStorage.removeItem("token");
      } catch (e) {
        console.warn("Could not remove token from localStorage:", e);
      }
    }
    return Promise.reject(error);
  }
);

// Caching
const responseCache = new Map();
const CACHE_DURATION = 30000;
const SHORT_CACHE_DURATION = 5000;

const getCacheKey = (method, url, params = {}) => `${method}:${url}:${JSON.stringify(params)}`;

const cachedRequest = async (requestFn, cacheKey, cacheDuration = CACHE_DURATION) => {
  const now = Date.now();
  const cached = responseCache.get(cacheKey);
  if (cached && (now - cached.timestamp) < cacheDuration) {
    console.log(`Using cached response for: ${cacheKey}`);
    return cached.data;
  }

  try {
    const response = await requestFn();
    responseCache.set(cacheKey, { data: response, timestamp: now });
    return response;
  } catch (error) {
    responseCache.delete(cacheKey);
    throw error;
  }
};

export const clearCache = (pattern = null) => {
  if (!pattern) return responseCache.clear();
  for (const key of responseCache.keys()) {
    if (key.includes(pattern)) responseCache.delete(key);
  }
};

// API functions
export const logPrayer = async (date, prayerName) => {
  try {
    const { data } = await prayerApi.post("/log", { date, prayerName });
    clearCache('today');
    clearCache('stats');
    clearCache('logs');
    clearCache('streak');
    return data;
  } catch (error) {
    console.error("Log prayer error:", error);
    throw new Error(error.response?.data?.error || "Failed to log prayer");
  }
};

export const getPrayerStreak = async () => {
  const cacheKey = getCacheKey('GET', '/streak');
  return cachedRequest(() => prayerApi.get("/streak").then(res => res.data), cacheKey);
};

export const getPrayerLogs = async (startDate, endDate) => {
  const cacheKey = getCacheKey('GET', '/logs', { startDate, endDate });
  return cachedRequest(() =>
    prayerApi.get("/logs", { params: { startDate, endDate } }).then(res => res.data), cacheKey);
};

export const getTodayPrayerLog = async () => {
  const cacheKey = getCacheKey('GET', '/today');
  return cachedRequest(() => prayerApi.get("/today").then(res => res.data), cacheKey, SHORT_CACHE_DURATION);
};

export const getPrayerStats = async () => {
  const cacheKey = getCacheKey('GET', '/stats');
  return cachedRequest(() => prayerApi.get("/stats").then(res => res.data), cacheKey);
};

export const markPrayerAsQadha = async (date, prayerName, reason = "") => {
  try {
    const { data } = await prayerApi.post("/qadha", { date, prayerName, reason });
    clearCache('today');
    clearCache('stats');
    clearCache('qadha');
    clearCache('logs');
    return data;
  } catch (error) {
    console.error("Mark prayer as qadha error:", error);
    throw new Error(error.response?.data?.error || "Failed to mark prayer as qadha");
  }
};

export const getQadhaPrayers = async () => {
  const cacheKey = getCacheKey('GET', '/qadha');
  return cachedRequest(() => prayerApi.get("/qadha").then(res => res.data), cacheKey);
};

export const getBatchData = async () => {
  const cacheKey = 'batch:dashboard-data';
  return cachedRequest(async () => {
    const [todayLog, stats, streak, qadhaPrayers] = await Promise.allSettled([
      getTodayPrayerLog(),
      getPrayerStats(),
      getPrayerStreak(),
      getQadhaPrayers(),
    ]);

    return {
      todayLog: todayLog.status === 'fulfilled' ? todayLog.value : null,
      stats: stats.status === 'fulfilled' ? stats.value : null,
      streak: streak.status === 'fulfilled' ? streak.value : null,
      qadhaPrayers: qadhaPrayers.status === 'fulfilled' ? qadhaPrayers.value : null,
      errors: [todayLog, stats, streak, qadhaPrayers]
        .filter(result => result.status === 'rejected')
        .map(result => result.reason),
    };
  }, cacheKey, SHORT_CACHE_DURATION);
};

// Debounce helper
const debounce = (func, wait) => {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const debouncedCacheClear = debounce(clearCache, 1000);

// Request deduplication
const pendingRequests = new Map();

export const deduplicatedRequest = async (key, requestFn) => {
  if (pendingRequests.has(key)) {
    console.log(`Deduplicating request: ${key}`);
    return pendingRequests.get(key);
  }
  const promise = requestFn().finally(() => pendingRequests.delete(key));
  pendingRequests.set(key, promise);
  return promise;
};

// Optimized variants
export const getTodayPrayerLogOptimized = () => deduplicatedRequest('today-log', getTodayPrayerLog);
export const getPrayerStatsOptimized = () => deduplicatedRequest('prayer-stats', getPrayerStats);
export const getQadhaPrayersOptimized = () => deduplicatedRequest('qadha-prayers', getQadhaPrayers);

// Cleanup
export const cleanupPrayerApi = () => {
  responseCache.clear();
  pendingRequests.clear();
  clearTokenCache();
};

if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', cleanupPrayerApi);
}

// Exports
export { prayerApi };
