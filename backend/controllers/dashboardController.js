const User = require("../models/User");

// ===============================
// GET DASHBOARD STATS
// ===============================
exports.getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await User.countDocuments({ role: "user" });
    const totalAdmins = await User.countDocuments({ role: "admin" });

    // Temporary static revenue (replace with payments later)
    const monthlyRevenue = 45000;

    // Example growth data (later from DB)
    const memberGrowth = [
      { month: "Jan", members: 40 },
      { month: "Feb", members: 55 },
      { month: "Mar", members: 70 },
      { month: "Apr", members: 90 },
      { month: "May", members: totalMembers }
    ];

    res.json({
      totalMembers,
      totalAdmins,
      monthlyRevenue,
      memberGrowth
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
