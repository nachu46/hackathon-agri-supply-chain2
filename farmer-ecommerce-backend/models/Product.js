// models/Product.js
const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Farmer",
    required: true
  },
  image: {
    type: String,
    default: ""
  },
  category: {
    type: String,
    default: "Other"
  },
  description: {
    type: String,
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  // Enable virtuals
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual field for image URL (for frontend compatibility)
ProductSchema.virtual('imageUrl').get(function() {
  if (this.image) {
    // If image starts with http, it's already a full URL
    if (this.image.startsWith('http')) {
      return this.image;
    }
    // Otherwise, prepend the server URL
    return `${process.env.BASE_URL || 'http://localhost:5000'}${this.image}`;
  }
  // Default placeholder image
  return "https://via.placeholder.com/300x200?text=No+Image";
});

// Update timestamp before saving
ProductSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Product", ProductSchema);