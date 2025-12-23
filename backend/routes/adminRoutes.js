const express = require("express");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const User = require("../models/User");

const router = express.Router();

/* ================= DASHBOARD ================= */
router.get("/dashboard", auth, admin, async (req, res) => {
  const totalUsers = await User.countDocuments({ role: "user" });
  const totalTrainers = await User.countDocuments({ role: "trainer" });

  res.json({
    totalUsers,
    totalTrainers,
    revenue: 45000
  });
});

/* ================= MEMBERS ================= */
router.get("/members", auth, admin, async (req, res) => {
  const members = await User.find({ role: "user" })
    .populate("assignedTrainer", "name email");
  res.json(members);
});

router.post("/members", auth, admin, async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Member already exists" });

  const member = await User.create({
    name,
    email,
    password,
    role: "user"
  });

  res.json(member);
});

router.delete("/members/:id", auth, admin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Member deleted" });
});

/* ================= TRAINERS ================= */
router.get("/trainers", auth, admin, async (req, res) => {
  const trainers = await User.find({ role: "trainer" });
  res.json(trainers);
});

/* 🔥 ADD TRAINER (THIS WAS MISSING) 🔥 */
router.post("/trainers", auth, admin, async (req, res) => {
  const { name, email, specialization, experience, phone } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ message: "Trainer already exists" });
  }

  const trainer = await User.create({
    name,
    email,
    role: "trainer",
    specialization,
    experience,
    phone,
    password: "trainer@123" // default password
  });

  res.json(trainer);
});

/* ================= ASSIGN TRAINER ================= */
router.put("/assign-trainer", auth, admin, async (req, res) => {
  const { memberId, trainerId } = req.body;

  const member = await User.findById(memberId);
  if (!member) return res.status(404).json({ message: "Member not found" });

  member.assignedTrainer = trainerId;
  await member.save();

  res.json({ message: "Trainer assigned" });
});

module.exports = router;
