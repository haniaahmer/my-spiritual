// models/Zikr.js
import mongoose from "mongoose";

const zikrSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    count: {
      type: Number,
      default: 0,
      min: 0,
    },
    savedCounts: {
      type: [Number],
      default: [],
    },
    date: {
      type: Date,
      default: Date.now, // used for "total today"
    },
  },
  { timestamps: true }
);

// Add index for better query performance
zikrSchema.index({ userId: 1, date: 1 });

export const Zikr = mongoose.model("Zikr", zikrSchema);
