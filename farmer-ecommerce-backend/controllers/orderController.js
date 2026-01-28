const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (req, res) => {
  try {
    const { items, customerName, address, phone } = req.body;

    // Create Order
    const newOrder = new Order({
      items,
      customerName,
      address,
      phone,
      status: "Pending"
    });

    await newOrder.save();

    // 🔥 Increase Demand Per Product
    for (let item of items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { totalDemandKg: item.quantity }
      });
    }

    res.status(201).json({ message: "Order placed & demand updated", order: newOrder });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
