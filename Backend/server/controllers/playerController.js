const Player = require("../models/Player");

// @desc    Get all players
// @route   GET /api/players
const getPlayers = async (req, res) => {
  try {
    const players = await Player.find().populate("squad");
    res.status(200).json(players);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get a single player by ID
// @route   GET /api/players/:id
const getPlayerById = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id).populate("squad");
    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }
    res.status(200).json(player);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Create a player
// @route   POST /api/players
const createPlayer = async (req, res) => {
  const player = new Player({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    birthDate: req.body.birthDate,
    position: req.body.position,
    tshirtNumber: req.body.tshirtNumber,
    squad: req.body.squadId, // Assume squadId is passed in the request
  });

  try {
    const newPlayer = await player.save();
    res.status(201).json(newPlayer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Update a player
// @route   PUT /api/players/:id
const updatePlayer = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    // Update fields (only provided fields)
    if (req.body.firstName) player.firstName = req.body.firstName;
    if (req.body.lastName) player.lastName = req.body.lastName;
    if (req.body.position) player.position = req.body.position;
    if (req.body.tshirtNumber) player.tshirtNumber = req.body.tshirtNumber;

    const updatedPlayer = await player.save();
    res.status(200).json(updatedPlayer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Delete a player
// @route   DELETE /api/players/:id
const deletePlayer = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    await player.remove();
    res.status(200).json({ message: "Player deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
};
