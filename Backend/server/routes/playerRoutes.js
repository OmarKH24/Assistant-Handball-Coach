const express = require("express");
const router = express.Router();
const {
  getPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
} = require("../controllers/playerController");

// CRUD Routes
router.get("/", getPlayers); // Read all
router.get("/:id", getPlayerById); // Read one
router.post("/", createPlayer); // Create
router.put("/:id", updatePlayer); // Update
router.delete("/:id", deletePlayer); // Delete

module.exports = router;
