const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// TOTAL DEMAND FOR FRANCHISE
router.get("/total-demand", async (req, res) => {
  try {
    const orders = await Order.find({ sentToFranchise: true });

    let totalDemand = 0;

    orders.forEach(order => {
      order.products.forEach(item => {
        totalDemand += item.quantity;
      });
    });

    res.json({ totalDemand });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
