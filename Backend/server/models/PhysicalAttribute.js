const mongoose = require("mongoose");

const physicalAttributeSchema = new mongoose.Schema(
  {
    player: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      required: true,
    },
    squad: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Squad",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    height: Number, // In centimeters
    weight: Number, // In kilograms
    handReach: Number, // In centimeters
    legReach: Number, // In centimeters
    jump: {
      stability: Number, // Score 1-10
      movement: Number, // Score 1-10
    },
    velocity: Number, // In meters/second
  },
  { timestamps: true }
);

module.exports = mongoose.model("PhysicalAttribute", physicalAttributeSchema);
