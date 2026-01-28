const express = require("express");
const Franchise = require("../models/Franchise");

const router = express.Router();

// CREATE FRANCHISE
router.post("/", async (req, res) => {
  try {
    const franchise = new Franchise(req.body);
    await franchise.save();
    res.json(franchise);
  } catch (err) {
    console.error("Create Franchise Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET ALL FRANCHISES
router.get("/", async (req, res) => {
  try {
    const franchises = await Franchise.find();
    res.json(franchises);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE FRANCHISE
router.delete("/:id", async (req, res) => {
  try {
    await Franchise.findByIdAndDelete(req.params.id);
    res.json({ message: "Franchise deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find({ sentToFranchise: true, sentToWholesaler: false });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.put("/send-to-wholesaler/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status: "SENT_TO_WHOLESALER",
        sentToWholesaler: true
      },
      { new: true }
    );

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ error: "Failed to send to wholesaler" });
  }
});

router.put("/auto-process/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("products.productId");

    if (!order) return res.status(404).json({ error: "Order not found" });

    let canFulfill = true;

    for (let item of order.products) {
      if (!item.productId || item.productId.stock < item.quantity) {
        canFulfill = false;
        break;
      }
    }

    // If stock available → send to wholesaler
    if (canFulfill) {
      order.status = "SENT_TO_WHOLESALER";
      order.sentToWholesaler = true;
      order.autoProcessed = true;

      await order.save();

      return res.json({ success: true, message: "Auto sent to wholesaler", order });
    }

    // If stock NOT available
    order.status = "WAITING_STOCK";
    order.autoProcessed = true;
    await order.save();

    res.json({ success: false, message: "Waiting for stock", order });

  } catch (err) {
    console.error("Auto Process Error:", err);
    res.status(500).json({ error: err.message });
  }
});
router.get("/orders", async (req, res) => {
  const orders = await Order.find({ sentToFranchise: true });
  res.json(orders);
});

module.exports = router;
