const mongoose = require('mongoose');

const RejectedOrderSchema = new mongoose.Schema({
  customer: {
    fullName: String,
    email: String,
    phone: String,
    address: String,
  },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      name: String,
      price: Number,
      qty: Number,
      size: String,
      color: String,
      image: String,
    },
  ],
  totalAmount: Number,
  paymentReference: String,
  rejectedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('RejectedOrder', RejectedOrderSchema);