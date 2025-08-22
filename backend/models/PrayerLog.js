import mongoose from "mongoose";

const prayerFields = {
  completed: { type: Boolean, default: false },
  qadha: { type: Boolean, default: false },
  time: { type: String, default: "" },
  note: { type: String, default: "" },
};

const prayerLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  prayers: {
    fajr: { ...prayerFields },
    dhuhr: { ...prayerFields },
    asr: { ...prayerFields },
    maghrib: { ...prayerFields },
    isha: { ...prayerFields },
  },
  streakCount: {
    type: Number,
    default: 0,
  },
  totalCompleted: {
    type: Number,
    default: 0,
  },
  totalQadha: {
    type: Number,
    default: 0,
  },
  dailyGoal: {
    type: Number,
    default: 5,
  },
  notes: {
    type: String,
    default: "",
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 🧠 Ensure one log per user per day
prayerLogSchema.index({ userId: 1, date: 1 }, { unique: true });

// ✅ Virtuals
prayerLogSchema.virtual("completionPercentage").get(function () {
  const completedCount = Object.values(this.prayers).filter(p => p?.completed).length;
  return Math.round((completedCount / 5) * 100);
});

prayerLogSchema.virtual("completedToday").get(function () {
  return Object.values(this.prayers).filter(p => p?.completed).length;
});

prayerLogSchema.virtual("qadhaToday").get(function () {
  return Object.values(this.prayers).filter(p => p?.qadha).length;
});

// ✅ Methods
prayerLogSchema.methods.updateTotals = function () {
  this.totalCompleted = Object.values(this.prayers).filter(p => p?.completed).length;
  this.totalQadha = Object.values(this.prayers).filter(p => p?.qadha).length;
  return this;
};

prayerLogSchema.methods.allPrayersCompleted = function () {
  return ["fajr", "dhuhr", "asr", "maghrib", "isha"].every(
    name => this.prayers?.[name]?.completed
  );
};

prayerLogSchema.methods.getPrayerStatus = function (prayerName) {
  const prayer = this.prayers?.[prayerName?.toLowerCase()];
  if (!prayer) return null;
  if (prayer.completed) return "completed";
  if (prayer.qadha) return "qadha";
  return "pending";
};

export const PrayerLog = mongoose.model("PrayerLog", prayerLogSchema);
