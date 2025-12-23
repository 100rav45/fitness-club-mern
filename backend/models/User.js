const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    // =====================
    // BASIC USER INFO
    // =====================
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["user", "admin", "trainer"],
      default: "user"
    },

    // =====================
    // TRAINER DETAILS
    // =====================
    specialization: {
      type: String,
      default: ""
    },

    experience: {
      type: String,
      default: ""
    },

    phone: {
      type: String,
      default: ""
    },

    // =====================
    // MEMBER DETAILS
    // =====================
    membershipPlan: {
      type: String,
      default: null
    },

    assignedTrainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    planStart: {
      type: Date,
      default: null
    },

    planExpiry: {
      type: Date,
      default: null
    },

    // =====================
    // PASSWORD RESET (OTP)
    // =====================
    resetOTP: {
      type: String,
      default: null
    },

    otpExpiry: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
