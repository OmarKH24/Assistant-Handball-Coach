const mongoose = require("mongoose");

const squadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    ageCategory: {
      type: String,
      enum: ["U12", "U14", "U16", "U18", "Senior"],
      required: true,
    },
    coach: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    players: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Squad", squadSchema);
