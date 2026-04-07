const Order = require("../models/Order.Model");
const nodemailer = require("nodemailer");
const AllOrder = require("../models/AllOrder.model")
const { sendAcceptanceEmail } = require("../utils/mailTransporter");
const AcceptedOrder = require("../models/Accepted.model");
const SortedOrder = require("../models/SortedOrder");
const ProcessedOrder = require("../models/ProcessingOrder");
const {sendOnDeliveringMail} = require("../utils/onDeliveringMail")
const RejectedOrder = require("../models/Rejected.model");
const {sendProcessedEmail} = require("../utils/processedMail");
const {sendOrderDeliveredMail} =require("../utils/orderDelivered")
const DeliveredOrder = require("../models/OrderDelivered.model");
const Product = require("../models/Product")
const verifyOrder = async (req, res) => {
  try {
    const { reference, formData, cartItems, totalAmount } = req.body;

    const orderDetails = {
      customer: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        country: formData.country,
      },
      items: cartItems.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        size: item.userSelectedSize || "Standard",
        image: item.images?.[0] || item.image,
      })),
      totalAmount: totalAmount / 100,
      paymentReference: reference,
      paymentStatus: "Pending Manual Validation",
    };

   
    const inventoryUpdates = cartItems.map((item) =>
      Product.findByIdAndUpdate(item._id, {
        $inc: { quantity: -item.qty }, 
      })
    );


    const [savedActive, savedArchive] = await Promise.all([
      new Order(orderDetails).save(),
      new AllOrder(orderDetails).save(),
      ...inventoryUpdates, 
    ]);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "philipadebiyi2@gmail.com",
        pass: process.env.EMAIL_PASS, 
      },
    });

    const mailOptions = {
      from: '"Miraluxe Atelier" <philipadebiyi2@gmail.com>',
      to: "philipadebiyi2@gmail.com",
      subject: `New Order Received! [Ref: ${reference}]`,
      html: `
        <div style="font-family: 'Georgia', serif; border: 1px solid #e5e5e5; padding: 20px; max-width: 600px;">
          <h2 style="color: #9D8461; border-bottom: 1px solid #9D8461; padding-bottom: 10px;">New Order Alert</h2>
          <p><strong>Customer:</strong> ${formData.fullName}</p>
          <p><strong>Contact:</strong> ${formData.email} | ${formData.phone}</p>
          <p><strong>Total Amount:</strong> $${orderDetails.totalAmount}</p>
          
          <h3 style="margin-top: 20px;">Order Details:</h3>
          <ul style="list-style: none; padding: 0;">
            ${cartItems.map(item => `
              <li style="padding: 8px 0; border-bottom: 1px id #f9f9f9;">
                <strong>${item.name}</strong> - Qty: ${item.qty} (Size: ${item.userSelectedSize || 'Standard'})
              </li>
            `).join('')}
          </ul>
          
          <p style="margin-top: 20px; font-size: 12px; color: #666;">
            Inventory has been automatically deducted. Please log in to the curator dashboard to manage shipment.
          </p>
        </div>
      `,
    };

    transporter.sendMail(mailOptions).catch(err => console.error("Email failed to send:", err));

    console.log("✅ Order processed, inventory updated, and notification sent.");

    res.status(201).json({
      success: true,
      message: "Order placed and archived successfully!",
      orderId: savedActive._id,
    });

  } catch (error) {
    console.error("❌ Order Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to process order.",
      error: error.message,
    });
  }
};
const getAllOrders = async (req, res) => {
    try {
      console.log("Archive Access Requested: Fetching all logs...");
    
      const orders = await AllOrder.find()
        .populate("customer")
        .sort({ createdAt: -1 });
      console.log(`Inventory Scan Complete: ${orders.length} records retrieved.`);
    
      res.status(200).json({
        success: true,
        count: orders.length,
        orders: orders
      });
    } catch (error) {
      console.error("Critical Error in Acquisition Logs:", error.message);
      res.status(500).json({
        success: false,
        message: "Internal Server Error: Unable to retrieve archives.",
        error: error.message
      });
    }
};

const acceptOne = async (req, res) => {
  try {
    const orderId = req.params.id;

    const order = await Order.findById(orderId).populate("customer");

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Acquisition not found." });
    }

    const orderData = order.toObject();

    delete orderData._id;

    const acceptedOrder = new AcceptedOrder({
      ...orderData,
      status: "accepted",
      acceptedAt: new Date(),
    });

    await acceptedOrder.save();

    try {
      await sendAcceptanceEmail(order);
    } catch (mailError) {
      console.error("📧 Mailer Error:", mailError.message);
    }
    await Order.findByIdAndDelete(orderId);

    console.log("✅ Order Authorized and Moved:", orderId);

    res.status(200).json({
      success: true,
      message: "Order successfully accepted and client notified.",
    });
  } catch (error) {
    console.error("❌ Validation/Database Error:", error.message);
    res
      .status(500)
      .json({ success: false, message: `Validation Failed: ${error.message}` });
  }
};
const rejectOne = async (req, res) => {
  try {
    const orderId = req.params.id;
    const order = await Order.findById(orderId);

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found." });
    }

    const rejectedOrder = new RejectedOrder(order.toObject());
    await rejectedOrder.save();

    await Order.findByIdAndDelete(orderId);

    console.log("🗑️ Order Moved to Rejected Archive:", orderId);

    res.status(200).json({
      success: true,
      message: "Order rejected and archived.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
const getAllOrderspending = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAcceptedOrders = async (req, res) => {
  try {
    const orders = await AcceptedOrder.find()
      .populate("customer")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const processOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    
   
    const order = await AcceptedOrder.findById(orderId);

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Accepted order not found." });
    }

    const orderData = order.toObject();
    const originalId = order._id; 
    delete orderData._id;

    
    const sortedOrder = new SortedOrder({
      ...orderData,
      customer: {
        ...orderData.customer,
        fullName:
          orderData.customer.fullName ||
          `${orderData.customer.firstname} ${orderData.customer.lastname}`,
      },
      acceptedAt: orderData.acceptedAt || new Date(),
    });

    await sortedOrder.save();


    try {
      const { customer, items, totalAmount } = order;
      const orderRef = originalId.toString().slice(-6).toUpperCase();

    
      await sendProcessedEmail(customer, items, totalAmount, orderRef);
      
      console.log(`✅ Sorting Manifest sent to: ${customer.email}`);
    } catch (mailError) {
      
      console.error("📧 Mailer Error:", mailError.message);
    }

   
    await AcceptedOrder.findByIdAndDelete(orderId);

    res.status(200).json({
      success: true,
      message: "Order successfully sorted and client notified.",
    });

  } catch (error) {
    console.error("❌ Process Error:", error.message);
    res.status(500).json({ 
      success: false, 
      message: `Processing Failed: ${error.message}` 
    });
  }
};

const getSortedOrders = async (req, res) => {
  try {
    const orders = await SortedOrder.find()
      .populate("customer")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const dispatchOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    const order = await SortedOrder.findById(orderId);

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found in sorting." });
    }

    const orderData = order.toObject();
    const originalId = orderData._id;
    delete orderData._id;

    const newProcessedOrder = new ProcessedOrder({
      ...orderData,
      status: "Dispatched",
      processedAt: new Date(),
      customer: {
        ...orderData.customer,
        fullName:
          orderData.customer.fullName ||
          `${orderData.customer.firstname} ${orderData.customer.lastname}`,
      },
    });

    await newProcessedOrder.save();

    try {
      await sendOnDeliveringMail(newProcessedOrder);
    } catch (mailError) {
      console.error("📧 Mailer Error:", mailError.message);
    }

    await SortedOrder.findByIdAndDelete(orderId);

    res.status(200).json({
      success: true,
      message: "Order dispatched successfully and client notified.",
    });
  } catch (error) {
    console.error("❌ Dispatch Error:", error.message);
    res.status(500).json({
      success: false,
      message: `Dispatch Failed: ${error.message}`,
    });
  }
};
const getDeliveredOrders = async (req, res) => {
  try {
    const orders = await ProcessedOrder.find()
      .populate("customer")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
const archiveOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    const order = await ProcessedOrder.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found in Processed stage.",
      });
    }

    const orderData = order.toObject();
    delete orderData._id;

    const newDeliveredOrder = new DeliveredOrder({
      ...orderData,
      status: "Delivered",
      deliveredAt: new Date(),
      customer: {
        ...orderData.customer,
        fullName:
          orderData.customer.fullName ||
          `${orderData.customer.firstname} ${orderData.customer.lastname}`,
      },
    });

    await newDeliveredOrder.save();
    try {
      await sendOrderDeliveredMail(newDeliveredOrder);
    } catch (mailError) {
      console.error("📧 Mailer Error:", mailError.message);
    }
    await ProcessedOrder.findByIdAndDelete(orderId);

    res.status(200).json({
      success: true,
      message: "Order successfully archived and delivery confirmed.",
    });
  } catch (error) {
    console.error("❌ Archive Error:", error.message);
    res.status(500).json({
      success: false,
      message: `Archiving Failed: ${error.message}`,
    });
  }
};

const fetchArchive = async (req, res) => {
  try {
    const orders = await DeliveredOrder.find()
      .populate("customer")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
module.exports = {
  verifyOrder,
  getAllOrders,
  acceptOne,
  // acceptAll,
  rejectOne,
  getAllOrderspending,
  getAcceptedOrders,
  processOrder,
  getSortedOrders,
  dispatchOrder,
  getDeliveredOrders,
  archiveOrder,
  fetchArchive,
};
