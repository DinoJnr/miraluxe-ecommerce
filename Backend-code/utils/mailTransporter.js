const nodemailer = require("nodemailer");

// 1. You MUST define the transporter in this file so sendMail works
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "philipadebiyi2@gmail.com",
    pass: process.env.EMAIL_PASS, // Ensure this matches your .env
  },
});

const sendAcceptanceEmail = async (order) => {
  // --- FALLBACKS ---
  // Checks for 'qty' or 'quantity'
  const itemRows = order.items.map(item => {
    const quantity = item.qty || item.quantity || 1;
    const price = item.price || 0;
    
    return `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eeeeee; font-size: 14px;">${item.name}</td>
        <td style="padding: 12px; border-bottom: 1px solid #eeeeee; font-size: 14px; text-align: center;">${quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #eeeeee; font-size: 14px; text-align: right;">₦${price.toLocaleString()}</td>
      </tr>
    `;
  }).join("");

  // Checks for 'orderId' or '_id'
  const displayOrderId = order.orderId || (order._id ? order._id.toString().slice(-8).toUpperCase() : "N/A");

  // Checks for 'firstname' or 'fullName'
  const customerName = order.customer?.firstname || order.customer?.fullName || "Valued Client";

  const mailOptions = {
    from: '"MiraLuxe Archives" <philipadebiyi2@gmail.com>', // Use verified sender
    to: order.customer?.email || order.email,
    subject: `Acquisition Confirmed: Order #${displayOrderId}`,
    html: `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #f0f0f0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #020617; padding: 40px 20px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 2px; text-transform: uppercase;">MiraLuxe Archives</h1>
        </div>
        <div style="padding: 30px;">
          <h2 style="color: #020617; font-size: 20px; margin-bottom: 10px;">Order Confirmed</h2>
          <p style="font-size: 15px; line-height: 1.6; color: #64748b;">
            Hello <strong>${customerName}</strong>, your acquisition for the items listed below has been verified and confirmed.
          </p>
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; font-size: 13px; color: #475569;">Order ID: <strong>#${displayOrderId}</strong></p>
            <p style="margin: 5px 0 0 0; font-size: 13px; color: #475569;">Date: ${new Date().toLocaleDateString()}</p>
          </div>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <thead>
              <tr style="background-color: #f1f5f9;">
                <th style="text-align: left; padding: 12px; font-size: 12px; text-transform: uppercase; color: #475569;">Item</th>
                <th style="text-align: center; padding: 12px; font-size: 12px; text-transform: uppercase; color: #475569;">Qty</th>
                <th style="text-align: right; padding: 12px; font-size: 12px; text-transform: uppercase; color: #475569;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemRows}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" style="padding: 20px 12px 10px 12px; text-align: right; font-weight: bold; color: #64748b;">Total Amount:</td>
                <td style="padding: 20px 12px 10px 12px; text-align: right; font-weight: bold; font-size: 18px; color: #020617;">₦${(order.totalAmount || 0).toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>
          <div style="margin-top: 40px; border-top: 1px solid #f0f0f0; padding-top: 20px; text-align: center;">
            <p style="font-size: 14px; color: #334155;">Thank you for your patronage.</p>
            <p style="font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; margin-top: 10px;">Authenticated by MiraLuxe Curator</p>
          </div>
        </div>
        <div style="background-color: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #94a3b8;">
          &copy; ${new Date().getFullYear()} MiraLuxe Archives. All rights reserved.
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};


module.exports = { sendAcceptanceEmail };