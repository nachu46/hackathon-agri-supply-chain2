const express = require("express");
const router = express.Router();

console.log("✅ Demand Routes Loaded");

// Test Route
router.get("/test", (req, res) => {
  res.json({ success: true, message: "Demand API Working!" });
});

// Total Demand Route
router.get("/total-demand", (req, res) => {
  res.json({ success: true, totalDemand: 500 });
});

module.exports = router;
