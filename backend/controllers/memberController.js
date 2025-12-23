const User = require("../models/User");
const bcrypt = require("bcryptjs");

// ======================
// GET ALL MEMBERS
// ======================
exports.getMembers = async (req, res) => {
  try {
    const members = await User.find({ role: "user" }).select("-password");
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================
// ADD MEMBER
// ======================
exports.addMember = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "Member already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const member = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user"
    });

    res.json({ msg: "Member added successfully", member });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================
// UPDATE MEMBER
// ======================
exports.updateMember = async (req, res) => {
  try {
    const { name, email } = req.body;

    await User.findByIdAndUpdate(req.params.id, {
      name,
      email
    });

    res.json({ msg: "Member updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================
// DELETE MEMBER
// ======================
exports.deleteMember = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ msg: "Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ======================
// ASSIGN PLAN TO MEMBER
// ======================
exports.assignPlan = async (req, res) => {
  try {
    const { planName, durationMonths } = req.body;

    const startDate = new Date();
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + Number(durationMonths));

    await User.findByIdAndUpdate(req.params.id, {
      membershipPlan: planName,
      planStart: startDate,
      planExpiry: expiryDate
    });

    res.json({ msg: "Plan assigned successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

