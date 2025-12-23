const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

/* =========================
   GET LOGGED-IN USER
========================= */
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   UPDATE PROFILE
========================= */
router.put("/update", auth, async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ msg: "Name and email required" });
  }

  await User.findByIdAndUpdate(req.user.id, { name, email });
  res.json({ msg: "Profile updated" });
});

/* =========================
   GET USERS BY ROLE (MEMBER SAFE)
   /api/users/role/trainer
   /api/users/role/admin
========================= */
router.get("/role/:role", auth, async (req, res) => {
  try {
    const users = await User.find({ role: req.params.role }).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
