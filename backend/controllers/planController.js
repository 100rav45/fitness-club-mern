const Plan = require("../models/Plan");

// GET ALL PLANS
exports.getPlans = async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD PLAN
exports.addPlan = async (req, res) => {
  try {
    const { name, price, duration, features } = req.body;

    const exists = await Plan.findOne({ name });
    if (exists) {
      return res.status(400).json({ msg: "Plan already exists" });
    }

    const plan = await Plan.create({
      name,
      price,
      duration,
      features
    });

    res.json({ msg: "Plan created successfully", plan });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE PLAN
exports.updatePlan = async (req, res) => {
  try {
    await Plan.findByIdAndUpdate(req.params.id, req.body);
    res.json({ msg: "Plan updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE PLAN
exports.deletePlan = async (req, res) => {
  try {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ msg: "Plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
