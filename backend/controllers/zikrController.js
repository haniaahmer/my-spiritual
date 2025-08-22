import { Zikr } from "../models/Zikr.js";
import mongoose from "mongoose";

export const getZikrs = async (req, res) => {
  try {
    console.log("Get zikrs request - user:", req.user);
    
    const zikrs = await Zikr.find({ userId: req.user._id }).sort({ createdAt: -1 });
    console.log("Found zikrs:", zikrs);
    
    res.json(zikrs);
  } catch (err) {
    console.error("Error fetching zikrs:", err);
    res.status(500).json({ error: "Failed to fetch zikrs" });
  }
};

export const addZikr = async (req, res) => {
  try {
    const { name } = req.body;
    
    console.log("Add zikr request - name:", name);
    console.log("User from token:", req.user);
    
    // Validate input
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({ error: "Zikr name is required and must be a non-empty string" });
    }

    const trimmedName = name.trim();
    
    // Check if zikr with same name already exists for this user
    const existingZikr = await Zikr.findOne({ 
      userId: req.user._id, 
      name: trimmedName 
    });
    
    if (existingZikr) {
      return res.status(400).json({ error: "A zikr with this name already exists" });
    }

    const newZikr = new Zikr({ 
      userId: req.user._id, 
      name: trimmedName 
    });
    
    console.log("Creating new zikr:", newZikr);
    await newZikr.save();
    console.log("Zikr saved successfully:", newZikr);
    
    res.status(201).json(newZikr);
  } catch (err) {
    console.error("Error adding zikr:", err);
    res.status(500).json({ error: "Failed to add zikr" });
  }
};

export const incrementZikr = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log("Increment request - ID:", id);
    console.log("User from token:", req.user);
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid zikr ID" });
    }

    const zikr = await Zikr.findById(id);
    console.log("Found zikr:", zikr);
    
    if (!zikr) {
      return res.status(404).json({ error: "Zikr not found" });
    }
    
    // Check ownership
    console.log("Zikr userId:", zikr.userId.toString());
    console.log("Request user _id:", req.user._id.toString());
    
    if (zikr.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    console.log("Before increment - count:", zikr.count);
    zikr.count += 1;
    console.log("After increment - count:", zikr.count);
    
    await zikr.save();
    console.log("Saved to database successfully");
    
    res.json(zikr);
  } catch (err) {
    console.error("Error incrementing zikr:", err);
    res.status(500).json({ error: "Failed to increment zikr" });
  }
};

export const decrementZikr = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid zikr ID" });
    }

    const zikr = await Zikr.findById(id);
    if (!zikr) {
      return res.status(404).json({ error: "Zikr not found" });
    }
    
    // Check ownership
    if (zikr.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    if (zikr.count > 0) {
      zikr.count -= 1;
      await zikr.save();
    }
    res.json(zikr);
  } catch (err) {
    console.error("Error decrementing zikr:", err);
    res.status(500).json({ error: "Failed to decrement zikr" });
  }
};

export const resetZikr = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid zikr ID" });
    }

    const zikr = await Zikr.findById(id);
    if (!zikr) {
      return res.status(404).json({ error: "Zikr not found" });
    }
    
    // Check ownership
    if (zikr.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    zikr.count = 0;
    await zikr.save();
    res.json(zikr);
  } catch (err) {
    console.error("Error resetting zikr:", err);
    res.status(500).json({ error: "Failed to reset zikr" });
  }
};

export const saveZikr = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid zikr ID" });
    }

    const zikr = await Zikr.findById(id);
    if (!zikr) {
      return res.status(404).json({ error: "Zikr not found" });
    }
    
    // Check ownership
    if (zikr.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    if (zikr.count > 0) {
      zikr.savedCounts.push(zikr.count);
      zikr.count = 0;
      await zikr.save();
    }
    res.json(zikr);
  } catch (err) {
    console.error("Error saving zikr session:", err);
    res.status(500).json({ error: "Failed to save zikr session" });
  }
};

export const totalToday = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const zikrs = await Zikr.find({
      userId: req.user._id,
      date: { $gte: today },
    });

    const total = zikrs.reduce((sum, zikr) => {
      return sum + zikr.savedCounts.reduce((a, b) => a + b, 0);
    }, 0);

    res.json({ totalToday: total });
  } catch (err) {
    console.error("Error getting total today:", err);
    res.status(500).json({ error: "Failed to get total today" });
  }
};

export const deleteZikr = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid zikr ID" });
    }

    const zikr = await Zikr.findById(id);
    if (!zikr) {
      return res.status(404).json({ error: "Zikr not found" });
    }
    
    // Check ownership
    if (zikr.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    await Zikr.findByIdAndDelete(id);
    res.json({ message: "Zikr deleted successfully" });
  } catch (err) {
    console.error("Error deleting zikr:", err);
    res.status(500).json({ error: "Failed to delete zikr" });
  }
};
