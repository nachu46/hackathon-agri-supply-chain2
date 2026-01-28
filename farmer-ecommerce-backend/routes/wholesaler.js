const express = require("express");
const Wholesaler = require("../models/Wholesaler");

const router = express.Router();

// CREATE wholesaler
router.post("/", async (req, res) => {
  try {
    const wholesaler = new Wholesaler(req.body);
    await wholesaler.save();
    res.json(wholesaler);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all wholesalers
router.get("/", async (req, res) => {
  try {
    const wholesalers = await Wholesaler.find();
    res.json(wholesalers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE wholesaler
router.delete("/:id", async (req, res) => {
  try {
    await Wholesaler.findByIdAndDelete(req.params.id);
    res.json({ message: "Wholesaler deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find({ sentToWholesaler: true });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/orders", async (req, res) => {
  const orders = await Order.find({ sentToWholesaler: true });
  res.json(orders);
});

module.exports = router;
