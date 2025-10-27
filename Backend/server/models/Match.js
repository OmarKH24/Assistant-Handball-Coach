const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },
    tournament: {
      type: String,
      enum: ["A", "B", "C", "Friendly", "Other"],
      required: true,
    },
    place: String,
    opponent: {
      type: String,
      required: true,
    },
    isHome: {
      type: Boolean,
      default: false,
    },
    score: {
      team: {
        type: Number,
        required: true,
      },
      opponent: {
        type: Number,
        required: true,
      },
    },
    squad: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Squad",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Match", matchSchema);
