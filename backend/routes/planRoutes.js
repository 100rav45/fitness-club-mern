const express = require("express");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const {
  getPlans,
  addPlan,
  updatePlan,
  deletePlan
} = require("../controllers/planController");

const router = express.Router();

router.get("/", auth, admin, getPlans);
router.post("/", auth, admin, addPlan);
router.put("/:id", auth, admin, updatePlan);
router.delete("/:id", auth, admin, deletePlan);

module.exports = router;
