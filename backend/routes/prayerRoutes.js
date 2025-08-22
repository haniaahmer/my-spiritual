import express from "express";
import { 
  logPrayer, 
  getStreak, 
  getTodayPrayerLog, 
  getPrayerLogs, 
  getPrayerStats, 
  markPrayerAsQadha, 
  getQadhaPrayers, 
  getWeeklySummary,
 
} from "../controllers/prayerController.js";
import { getMonthlyPrayerReport } from "../controllers/prayerController.js";
import { requireSignIn } from "../Middlewares/authMiddlewares.js";

const router = express.Router();

// ✅ Protect all prayer routes
router.use(requireSignIn);

// ✅ Routes
router.post("/log", logPrayer);                    // POST /api/prayer/log
router.post("/qadha", markPrayerAsQadha);         // POST /api/prayer/qadha
router.get("/streak", getStreak);                  // GET  /api/prayer/streak
router.get("/today", getTodayPrayerLog);           // GET  /api/prayer/today
router.get("/logs", getPrayerLogs);                // GET  /api/prayer/logs
router.get("/stats", getPrayerStats);              // GET  /api/prayer/stats
router.get("/qadha", getQadhaPrayers);            // GET  /api/prayer/qadha
router.get("/report",requireSignIn, getMonthlyPrayerReport);
router.get("/weekly", requireSignIn, getWeeklySummary);
export default router;
