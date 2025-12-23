const User = require("../models/User");
const bcrypt = require("bcryptjs");

/* ================= ADD TRAINER ================= */
exports.addTrainer = async (req, res) => {
  try {
    const { name, email, password, specialization, experience, phone } = req.body;

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Trainer already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const trainer = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "trainer",
      specialization,
      experience,
      phone
    });

    res.json(trainer);
  } catch (err) {
    res.status(500).json({ message: "Failed to add trainer" });
  }
};

/* ================= GET TRAINERS ================= */
exports.getTrainers = async (req, res) => {
  const trainers = await User.find({ role: "trainer" }).select("-password");
  res.json(trainers);
};
