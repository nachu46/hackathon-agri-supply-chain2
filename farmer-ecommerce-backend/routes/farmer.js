const express = require("express");
const Farmer = require("../models/Farmer");

const router = express.Router();

// CREATE farmer
router.post("/", async (req, res) => {
  try {
    const farmer = new Farmer(req.body);
    await farmer.save();
    res.json(farmer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all farmers
router.get("/", async (req, res) => {
  try {
    const farmers = await Farmer.find();
    res.json(farmers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE farmer
router.delete("/:id", async (req, res) => {
  try {
    await Farmer.findByIdAndDelete(req.params.id);
    res.json({ message: "Farmer deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
