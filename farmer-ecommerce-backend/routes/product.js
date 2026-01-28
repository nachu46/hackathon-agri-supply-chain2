const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");

const router = express.Router();

// Image Storage Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ADD PRODUCT WITH IMAGE
router.post("/add", upload.single("image"), async (req, res) => {
  try {
    const { name, price, stock, farmerId } = req.body;

    const product = await Product.create({
      name,
      price,
      stock,
      farmerId,
      image: req.file ? req.file.filename : null
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL PRODUCTS
router.get("/all", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// UPDATE PRODUCT
router.put("/update/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

module.exports = router;
