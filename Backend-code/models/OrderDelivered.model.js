const mongoose = require("mongoose");

const deliveredOrderSchema = new mongoose.Schema(
  {
    customer: {
      fullName: String,
      email: String,
      phone: String,
      address: String,
      city: String,
      state: String,
      country: String,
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
    paymentStatus: String,
    paymentReference: String,
    orderDate: Date,
    acceptedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

module.exports = mongoose.model("deliveredOrder", deliveredOrderSchema);
