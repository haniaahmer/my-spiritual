import { Router } from "express";
import {
  getZikrs,
  addZikr,
  incrementZikr,
  decrementZikr,
  resetZikr,
  saveZikr,
  totalToday,
  deleteZikr,
} from "../controllers/zikrController.js";
import { requireSignIn } from "../Middlewares/authMiddlewares.js";

const router = Router();

// Protect all zikr routes
router.use(requireSignIn);

// Zikr CRUD and actions
router.get("/get", getZikrs);
router.post("/add", addZikr);
router.put("/increment/:id", incrementZikr);
router.put("/decrement/:id", decrementZikr);
router.put("/reset/:id", resetZikr);
router.put("/save/:id", saveZikr);
router.delete("/delete/:id", deleteZikr);

// Stats
router.get("/total/today", totalToday);

export default router;
