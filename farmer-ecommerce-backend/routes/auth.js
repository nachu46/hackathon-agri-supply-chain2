const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Farmer = require("../models/Farmer");
const Admin = require("../models/Admin");

const router = express.Router();

// Farmer Register
router.post("/farmer/register", async (req, res) => {
  try {
    const { name, phone, location, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const farmer = await Farmer.create({
      name,
      phone,
      location,
      password: hashed
    });

    res.json({ message: "Farmer registered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Farmer Login
router.post("/farmer/login", async (req, res) => {
  try {
    const { phone, password } = req.body;

    const farmer = await Farmer.findOne({ phone });
    if (!farmer) return res.status(404).json({ error: "Farmer not found" });

    const match = await bcrypt.compare(password, farmer.password);
    if (!match) return res.status(401).json({ error: "Wrong password" });

    const token = jwt.sign({ id: farmer._id, role: "farmer" }, process.env.JWT_SECRET);

    res.json({ token, farmer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Register (One Time)
router.post("/admin/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    await Admin.create({ email, password: hashed });

    res.json({ message: "Admin created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Login
router.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ error: "Admin not found" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ error: "Wrong password" });

    const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.JWT_SECRET);

    res.json({ token, admin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
