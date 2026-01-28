const mongoose = require("mongoose");

const FarmerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  location: String,
  password: String,
  products: [
    {
      name: String,
      producedQty: Number,
      soldQty: { type: Number, default: 0 }
    }
  ]
});

module.exports = mongoose.model("Farmer", FarmerSchema);
