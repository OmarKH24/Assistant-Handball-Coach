const mongoose = require("mongoose");

const trainingSessionSchema = new mongoose.Schema(
  {
    name: String,
    date: {
      type: Date,
      required: true,
    },
    squad: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Squad",
      required: true,
    },
    sessionPlan: String,
    attendance: [
      {
        player: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Player",
          required: true,
        },
        attended: {
          type: Boolean,
          default: false,
        },
        arrivalTime: Date,
        departureTime: Date,
      },
    ],
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("TrainingSession", trainingSessionSchema);
