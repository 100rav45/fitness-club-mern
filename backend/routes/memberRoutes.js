const express = require("express");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  getMembers,
  addMember,
  updateMember,
  deleteMember,
  assignPlan          // ✅ IMPORT ADDED
} = require("../controllers/memberController");

const router = express.Router();

// ======================
// MEMBER CRUD (ADMIN ONLY)
// ======================
router.get("/", auth, admin, getMembers);
router.post("/", auth, admin, addMember);
router.put("/:id", auth, admin, updateMember);
router.delete("/:id", auth, admin, deleteMember);

// ======================
// ASSIGN MEMBERSHIP PLAN
// ======================
router.put("/:id/assign-plan", auth, admin, assignPlan);

module.exports = router;
