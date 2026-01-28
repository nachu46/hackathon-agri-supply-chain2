const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// CREATE ORDER FROM CHECKOUT
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({ success: true, order });
  } catch (err) {
    console.error("Order Save Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET ALL ORDERS (OPTIONAL)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const order = new Order({
      ...req.body,
      status: "SENT_TO_FRANCHISE",
      sentToFranchise: true,
      autoProcessed: false,
      createdAt: new Date()
    });

    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
