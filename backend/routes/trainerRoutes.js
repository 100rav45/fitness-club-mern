const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

/**
 * ======================================
 * TRAINER DASHBOARD – GET ASSIGNED MEMBERS
 * ======================================
 * Route: GET /api/trainer/members
 * Access: Trainer only
 */
router.get("/members", auth, async (req, res) => {
  try {
    // Allow ONLY trainers
    if (req.user.role !== "trainer") {
      return res.status(403).json({ msg: "Trainer access only" });
    }

    // Find members assigned to this trainer
    const members = await User.find({
      role: "member",
      assignedTrainer: req.user.id
    }).select("-password");

    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * ======================================
 * TRAINER PROFILE (OPTIONAL BUT USEFUL)
 * ======================================
 * Route: GET /api/trainer/me
 * Access: Trainer only
 */
router.get("/me", auth, async (req, res) => {
  try {
    if (req.user.role !== "trainer") {
      return res.status(403).json({ msg: "Trainer access only" });
    }

    const trainer = await User.findById(req.user.id).select("-password");

    res.json(trainer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
