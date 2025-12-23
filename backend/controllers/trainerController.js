const Trainer = require("../models/Trainer");

// GET ALL TRAINERS
exports.getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find();
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD TRAINER
exports.addTrainer = async (req, res) => {
  try {
    const { name, email, specialization, experience, phone } = req.body;

    const exists = await Trainer.findOne({ email });
    if (exists) {
      return res.status(400).json({ msg: "Trainer already exists" });
    }

    const trainer = await Trainer.create({
      name,
      email,
      specialization,
      experience,
      phone
    });

    res.json({ msg: "Trainer added successfully", trainer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE TRAINER
exports.updateTrainer = async (req, res) => {
  try {
    await Trainer.findByIdAndUpdate(req.params.id, req.body);
    res.json({ msg: "Trainer updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE TRAINER
exports.deleteTrainer = async (req, res) => {
  try {
    await Trainer.findByIdAndDelete(req.params.id);
    res.json({ msg: "Trainer deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
