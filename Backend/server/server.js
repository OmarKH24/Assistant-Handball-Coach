// Load environment variables
require("dotenv").config();

// Import dependencies
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Initialize Express
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow React app to connect
app.use(express.json()); // Parse JSON request bodies

// Routes
const playerRoutes = require("./routes/playerRoutes");
app.use("/api/players", playerRoutes);

//
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

//
const squadRoutes = require("./routes/squadRoutes");
app.use("/api/squads", squadRoutes);

//
const matchRoutes = require("./routes/matchRoutes");
app.use("/api/matchs", matchRoutes);

//
const trainingSessionRoutes = require("./routes/trainingSessionRoutes");
app.use("/api/trainingSessions", trainingSessionRoutes);

//
const performanceMetricRoutes = require("./routes/performanceMetricRoutes");
app.use("/api/performanceMetrics", performanceMetricRoutes);

//
const physicalAttributeRoutes = require("./routes/physicalAttributeRoutes");
app.use("/api/physicalAttributes", physicalAttributeRoutes);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Basic route to test server
app.get("/", (req, res) => {
  res.send("Handball Coach API is running!");
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
