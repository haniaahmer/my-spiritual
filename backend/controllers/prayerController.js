import { PrayerLog } from "../models/PrayerLog.js";
import { generatePrayerReport } from "../SERVICES/generatePrayerReport.js";
import moment from "moment";

// ✅ Log a prayer
export const logPrayer = async (req, res) => {
  try {
    const { date, prayerName, time, note } = req.body;
    const userId = req.user._id;

    const validPrayers = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
    if (!date || !prayerName) {
      return res.status(400).json({ error: "date and prayerName are required." });
    }
    if (!validPrayers.includes(prayerName.toLowerCase())) {
      return res.status(400).json({ error: "Invalid prayer name." });
    }

    const logDate = new Date(date);
    logDate.setHours(0, 0, 0, 0);

    let log = await PrayerLog.findOne({ userId, date: logDate });
    if (!log) {
      log = new PrayerLog({ userId, date: logDate });
    }

    const prayerKey = prayerName.toLowerCase();
    log.prayers[prayerKey] = {
      completed: true,
      qadha: false,
      time: time || "",
      note: note || ""
    };

    log.updateTotals();

    if (log.allPrayersCompleted() && log.streakCount === 0) {
      const yesterday = new Date(logDate);
      yesterday.setDate(yesterday.getDate() - 1);

      const prevLog = await PrayerLog.findOne({ userId, date: yesterday });

      if (prevLog && prevLog.allPrayersCompleted()) {
        log.streakCount = prevLog.streakCount + 1;
      } else {
        log.streakCount = 1;
      }
    }

    await log.save();
    res.status(200).json({
      message: "Prayer logged successfully",
      data: log,
      completionPercentage: log.completionPercentage,
      completedToday: log.completedToday
    });

  } catch (err) {
    console.error("Error logging prayer:", err);
    res.status(500).json({ error: "Failed to log prayer. Try again later." });
  }
};

// ✅ Mark prayer as qadha
export const markPrayerAsQadha = async (req, res) => {
  try {
    const { date, prayerName, reason } = req.body;
    const userId = req.user._id;

    const validPrayers = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
    if (!date || !prayerName) {
      return res.status(400).json({ error: "date and prayerName are required." });
    }
    if (!validPrayers.includes(prayerName.toLowerCase())) {
      return res.status(400).json({ error: "Invalid prayer name." });
    }

    const logDate = new Date(date);
    logDate.setHours(0, 0, 0, 0);

    let log = await PrayerLog.findOne({ userId, date: logDate });
    if (!log) {
      log = new PrayerLog({ userId, date: logDate });
    }

    const prayerKey = prayerName.toLowerCase();
    log.prayers[prayerKey] = {
      completed: false,
      qadha: true,
      time: "",
      note: reason || ""
    };

    log.updateTotals();

    await log.save();
    res.status(200).json({
      message: "Prayer marked as qadha",
      data: log,
      qadhaToday: log.qadhaToday
    });

  } catch (err) {
    console.error("Error marking prayer as qadha:", err);
    res.status(500).json({ error: "Failed to mark prayer as qadha. Try again later." });
  }
};

// ✅ Get current prayer streak
export const getStreak = async (req, res) => {
  try {
    const userId = req.user._id;

    const latestLog = await PrayerLog.findOne({ userId }).sort({ date: -1 });

    res.status(200).json({ streak: latestLog?.streakCount || 0 });
  } catch (err) {
    console.error("Error getting streak:", err);
    res.status(500).json({ error: "Failed to get streak" });
  }
};

// ✅ Get today's prayer log
export const getTodayPrayerLog = async (req, res) => {
  try {
    const userId = req.user._id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let log = await PrayerLog.findOne({ userId, date: today });

    if (!log) {
      log = new PrayerLog({ userId, date: today });
      await log.save();
    }

    res.status(200).json({
      data: log,
      completionPercentage: log.completionPercentage,
      completedToday: log.completedToday,
      qadhaToday: log.qadhaToday
    });
  } catch (err) {
    console.error("Error getting today's prayer log:", err);
    res.status(500).json({ error: "Failed to get today's prayer log" });
  }
};

// ✅ Get prayer logs for a date range
export const getPrayerLogs = async (req, res) => {
  try {
    const userId = req.user._id;
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: "startDate and endDate are required." });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    const logs = await PrayerLog.find({
      userId,
      date: { $gte: start, $lte: end }
    }).sort({ date: -1 });

    res.status(200).json({ data: logs });
  } catch (err) {
    console.error("Error getting prayer logs:", err);
    res.status(500).json({ error: "Failed to get prayer logs" });
  }
};

// ✅ Get prayer statistics
export const getPrayerStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const latestLog = await PrayerLog.findOne({ userId }).sort({ date: -1 });

    const totalCompleted = await PrayerLog.aggregate([
      { $match: { userId } },
      { $group: { _id: null, total: { $sum: "$totalCompleted" } } }
    ]);

    const totalQadha = await PrayerLog.aggregate([
      { $match: { userId } },
      { $group: { _id: null, total: { $sum: "$totalQadha" } } }
    ]);

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const weeklyLogs = await PrayerLog.find({
      userId,
      date: { $gte: weekAgo }
    });

    const weeklyAverage = weeklyLogs.length > 0
      ? weeklyLogs.reduce((sum, log) => sum + log.completedToday, 0) / weeklyLogs.length
      : 0;

    const qadhaLogs = await PrayerLog.find({
      userId,
      $or: [
        { "prayers.fajr.qadha": true },
        { "prayers.dhuhr.qadha": true },
        { "prayers.asr.qadha": true },
        { "prayers.maghrib.qadha": true },
        { "prayers.isha.qadha": true }
      ]
    }).sort({ date: -1 }).limit(10);

    res.status(200).json({
      currentStreak: latestLog?.streakCount || 0,
      totalCompleted: totalCompleted[0]?.total || 0,
      totalQadha: totalQadha[0]?.total || 0,
      weeklyAverage: Math.round(weeklyAverage * 10) / 10,
      qadhaLogs
    });
  } catch (err) {
    console.error("Error getting prayer stats:", err);
    res.status(500).json({ error: "Failed to get prayer statistics" });
  }
};

// ✅ Get qadha prayers
export const getQadhaPrayers = async (req, res) => {
  try {
    const userId = req.user._id;

    const qadhaLogs = await PrayerLog.find({
      userId,
      $or: [
        { "prayers.fajr.qadha": true },
        { "prayers.dhuhr.qadha": true },
        { "prayers.asr.qadha": true },
        { "prayers.maghrib.qadha": true },
        { "prayers.isha.qadha": true }
      ]
    }).sort({ date: -1 }).limit(20);

    res.status(200).json({ data: qadhaLogs });
  } catch (err) {
    console.error("Error getting qadha prayers:", err);
    res.status(500).json({ error: "Failed to get qadha prayers" });
  }
};

// ✅ Monthly PDF Report
export const getMonthlyPrayerReport = async (req, res) => {
  try {
    const userId = req.user._id;
    const { month } = req.query;

    if (!month || !moment(month, "YYYY-MM", true).isValid()) {
      return res.status(400).json({ error: "Invalid or missing month. Format: YYYY-MM" });
    }

    const start = moment(month).startOf("month").toDate();
    const end = moment(month).endOf("month").toDate();

    const logs = await PrayerLog.find({ userId, date: { $gte: start, $lte: end } }).sort({ date: 1 });

    if (logs.length === 0) {
      return res.status(404).json({ error: "No logs found for this month." });
    }

    generatePrayerReport(res, logs, month, req.user.name || "User");

  } catch (err) {
    console.error("Error generating report:", err);
    res.status(500).json({ error: "Failed to generate prayer report." });
  }
};

// ✅ Weekly Completion Summary for Chart
export const getWeeklySummary = async (req, res) => {
  try {
    const { start, end } = req.query;
    const userId = req.user._id;

    const logs = await PrayerLog.find({
      userId,
      date: { $gte: new Date(start), $lte: new Date(end) },
    });

    const summary = [];
    const dateMap = {};

    logs.forEach((log) => {
      const day = log.date.toISOString().split("T")[0];
      const completedCount = Object.values(log.prayers || {}).filter((p) => p.completed).length;
      dateMap[day] = completedCount;
    });

    const current = new Date(start);
    while (current <= new Date(end)) {
      const dateStr = current.toISOString().split("T")[0];
      summary.push({ date: dateStr, completedCount: dateMap[dateStr] || 0 });
      current.setDate(current.getDate() + 1);
    }

    res.json(summary);
  } catch (err) {
    console.error("Error getting weekly summary:", err);
    res.status(500).json({ message: "Failed to get weekly summary" });
  }
};
