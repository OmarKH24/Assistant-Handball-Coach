const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
  {
    nationalID: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    birthDate: {
      type: Date,
      required: true,
    },
    position: {
      type: String,
      enum: [
        "Goalkeeper",
        "Left Back",
        "Right Back",
        "Center Back",
        "Winger",
        "PlayMaker",
      ],
      required: true,
    },
    tshirtNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 99,
    },
    squad: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Squad",
      required: true,
    },
    notes: [
      {
        date: Date,
        description: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Player", playerSchema);
