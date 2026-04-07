const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    currency: String,
    quantity: Number,
    category: String,
    subCategory: String,
    description: String,
    shippingCost: Number,
    gender: String,
    metaTitle: String,
    keywords: String,
    images: [String], 
    colors: [String],
    sizes: [String],
    specs: [{ key: String, value: String }],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
