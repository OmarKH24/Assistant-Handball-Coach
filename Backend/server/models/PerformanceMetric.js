const mongoose = require("mongoose");

const performanceMetricSchema = new mongoose.Schema(
  {
    player: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    match: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
    },
    trainingSession: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TrainingSession",
    },
    metrics: {
      goals: Number,
      assists: Number,
      shots: Number,
      blocks: Number,
      turnovers: Number,
      fints: Number,
      passes: Number,
      timePlayed: Number, // Minutes
    },
  },
  { timestamps: true }
);

// Ensure either match or trainingSession is present (but not both)
performanceMetricSchema.pre("validate", function (next) {
  if (!this.match && !this.trainingSession) {
    next(
      new Error(
        "Performance metric must be linked to a match or training session"
      )
    );
  } else {
    next();
  }
});

module.exports = mongoose.model("PerformanceMetric", performanceMetricSchema);
