const express = require("express");
const Farmer = require("../models/Farmer");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Franchise = require("../models/Franchise");
const Wholesaler = require("../models/Wholesaler");

const router = express.Router();

// ========================
// FARMERS (ADMIN FULL CRUD)
// ========================

// GET ALL FARMERS
router.get("/farmers", async (req, res) => {
  try {
    const farmers = await Farmer.find();
    res.json(farmers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE FARMER
router.post("/farmers", async (req, res) => {
  try {
    const farmer = new Farmer(req.body);
    await farmer.save();
    res.json(farmer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE FARMER
router.put("/farmer/:id", async (req, res) => {
  try {
    const updated = await Farmer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE FARMER
router.delete("/farmer/:id", async (req, res) => {
  try {
    await Farmer.findByIdAndDelete(req.params.id);
    res.json({ message: "Farmer deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// PRODUCTS (ADMIN FULL CRUD)
// ========================

// GET ALL PRODUCTS
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE PRODUCT
router.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE PRODUCT
router.put("/product/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE PRODUCT
router.delete("/product/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// FRANCHISES (ADMIN FULL CRUD)
// ========================

// GET ALL FRANCHISES
router.get("/franchises", async (req, res) => {
  try {
    const franchises = await Franchise.find();
    res.json(franchises);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE FRANCHISE
router.post("/franchises", async (req, res) => {
  try {
    const franchise = new Franchise(req.body);
    await franchise.save();
    res.json(franchise);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE FRANCHISE
router.put("/franchise/:id", async (req, res) => {
  try {
    const updated = await Franchise.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE FRANCHISE
router.delete("/franchise/:id", async (req, res) => {
  try {
    await Franchise.findByIdAndDelete(req.params.id);
    res.json({ message: "Franchise deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// WHOLESALERS (ADMIN FULL CRUD)
// ========================

// GET ALL WHOLESALERS
router.get("/wholesalers", async (req, res) => {
  try {
    const wholesalers = await Wholesaler.find();
    res.json(wholesalers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE WHOLESALER
router.post("/wholesalers", async (req, res) => {
  try {
    const wholesaler = new Wholesaler(req.body);
    await wholesaler.save();
    res.json(wholesaler);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE WHOLESALER
router.put("/wholesaler/:id", async (req, res) => {
  try {
    const updated = await Wholesaler.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE WHOLESALER
router.delete("/wholesaler/:id", async (req, res) => {
  try {
    await Wholesaler.findByIdAndDelete(req.params.id);
    res.json({ message: "Wholesaler deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================
// ORDERS
// ========================

router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate("products.productId");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/order/:id/status", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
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
    res.status(500).json({ message: "Failed to send to wholesaler" });
  }
});

// ========================
// DASHBOARD STATS
// ========================

router.get("/stats", async (req, res) => {
  try {
    const farmers = await Farmer.countDocuments();
    const products = await Product.countDocuments();
    const orders = await Order.countDocuments();
    const franchises = await Franchise.countDocuments();
    const wholesalers = await Wholesaler.countDocuments();

    const revenueData = await Order.find();
    const totalRevenue = revenueData.reduce(
      (sum, o) => sum + (o.totalAmount || 0),
      0
    );

    res.json({
      farmers,
      products,
      orders,
      franchises,
      wholesalers,
      totalRevenue
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.put("/send-to-franchise/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status: "SENT_TO_FRANCHISE",
        sentToFranchise: true
      },
      { new: true }
    );

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ error: "Failed to send to franchise" });
  }
});

module.exports = router;
