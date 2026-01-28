const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  address: String,

  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: Number
    }
  ],
status: {
  type: String,
  default: "PENDING"
},
sentToFranchise: { type: Boolean, default: true },
sentToWholesaler: { type: Boolean, default: false },
autoProcessed: { type: Boolean, default: false },

  totalAmount: Number,

  status: { type: String, default: "PENDING" },

  sentToAdmin: { type: Boolean, default: true },
  sentToFranchise: { type: Boolean, default: false },
  sentToWholesaler: { type: Boolean, default: false },

  createdAt: Date
});

module.exports = mongoose.model("Order", orderSchema);
