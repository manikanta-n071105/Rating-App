import express from "express";
import Rating from "../models/Rating.js";
import Team from "../models/Team.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ✅ Get visible + open teams
router.get("/teams", authMiddleware, async (req, res) => {
  const teams = await Team.find({
    isVisible: true,
    ratingOpen: true
  });
  res.json(teams);
});

// 🚫 RATE ONLY ONCE
router.post("/rate", authMiddleware, async (req, res) => {
  const { teamId, rating } = req.body;
  const userId = req.userId; // 🔐 FROM TOKEN ONLY

  try {
    await Rating.create({ teamId, rating, userId });
    res.json({ msg: "Rating saved" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        msg: "You have already rated this team"
      });
    }
    res.status(500).json({ msg: "Server error" });
  }
});

// 📜 Rating history
router.get("/history", authMiddleware, async (req, res) => {
  const history = await Rating.find({ userId: req.userId })
    .populate("teamId", "name");
  res.json(history);
});

export default router;
