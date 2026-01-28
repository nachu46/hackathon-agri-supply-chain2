const mongoose = require("mongoose");

const franchiseSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String
});

module.exports = mongoose.model("Franchise", franchiseSchema);
