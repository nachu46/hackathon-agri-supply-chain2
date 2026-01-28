const mongoose = require("mongoose");

const wholesalerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  pricing: [
    {
      product: String,
      pricePerKg: Number
    }
  ]
});

module.exports = mongoose.model("Wholesaler", wholesalerSchema);
