const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    nationalID: {
      type: String,
      required: true,
      unique: true, // Prevent duplicate accounts
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // Prevent duplicate accounts
    },
    role: {
      type: String,
      enum: ["admin", "coach"],
      required: true,
    },
    contractDetails: {
      startDate: Date,
      endDate: Date,
      // Add other contract fields as needed
    },
    squads: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Squad",
      },
    ],
  },
  { timestamps: true }
); // Adds createdAt/updatedAt fields

module.exports = mongoose.model("User", userSchema);
