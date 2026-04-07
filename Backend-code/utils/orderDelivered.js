const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "philipadebiyi2@gmail.com",
    pass: process.env.EMAIL_PASS, 
  },
});

const sendOrderDeliveredMail = async (order) => {
  const displayId = order.orderId || (order._id ? order._id.toString().slice(-8).toUpperCase() : "N/A");
  const customerName = order.customer?.fullName || order.customer?.firstname || "Valued Client";
  const city = order.customer?.city || "your residence";
  const state = order.customer?.state || "";

  const itemSummary = order.items.map(item => {
    const qty = item.qty || item.quantity || 1;
    const price = item.price || 0;
    const size = item.size || 'OS';
    
    return `
      <div style="display: flex; justify-content: space-between; font-size: 13px; margin-top: 10px; border-bottom: 1px solid #f9f9f9; padding-bottom: 5px;">
        <span>${qty}x ${item.name} <small style="color: #888;">(${size})</small></span>
        <span style="color: #9D8461; font-weight: bold;">₦${price.toLocaleString()}</span>
      </div>
    `;
  }).join('');

  const mailOptions = {
    from: '"Miraluxe Concierge" <philipadebiyi2@gmail.com>',
    to: order.customer?.email || order.email,
    subject: `Acquisition Complete: Your Miraluxe Order #${displayId}`,
    html: `
      <div style="font-family: 'Georgia', serif; color: #1a1a1a; max-width: 600px; margin: auto; border: 1px solid #f0e6d2; padding: 40px; background-color: #ffffff;">
        <div style="text-align: center; margin-bottom: 40px;">
          <h1 style="text-transform: uppercase; letter-spacing: 5px; font-weight: 300; font-size: 24px; margin: 0;">MiraLuxe</h1>
          <p style="text-transform: uppercase; font-size: 10px; color: #22c55e; letter-spacing: 3px; margin-top: 5px; font-weight: bold;">Delivery Successful</p>
        </div>

        <p style="font-style: italic; font-size: 16px;">Dear ${customerName},</p>
        
        <p style="line-height: 1.6; font-size: 14px; color: #444;">
          It is our pleasure to confirm that your curated selection has been successfully delivered. We trust the items meet the high standards of the <strong>Miraluxe</strong> experience.
        </p>

        <div style="background-color: #F9F6F2; padding: 25px; margin: 30px 0; border-left: 3px solid #22c55e;">
          <p style="margin: 0; font-size: 11px; text-transform: uppercase; color: #666; font-weight: bold;">Order Reference</p>
          <p style="margin: 5px 0 0 0; font-family: monospace; font-size: 18px; color: #1a1a1a;">#${displayId}</p>
          
          <p style="margin: 20px 0 0 0; font-size: 11px; text-transform: uppercase; color: #666; font-weight: bold;">Delivered To</p>
          <p style="margin: 5px 0 0 0; font-size: 13px; color: #1a1a1a;">${city}${state ? `, ${state}` : ""}</p>
        </div>

        <div style="margin: 30px 0;">
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #eee; padding-bottom: 10px; color: #888;">Acquired Manifest</p>
          ${itemSummary}
          <div style="text-align: right; margin-top: 15px; border-top: 1px solid #eee; padding-top: 10px;">
             <p style="font-size: 18px; color: #1a1a1a; font-weight: bold;">₦${(order.totalAmount || 0).toLocaleString()}</p>
          </div>
        </div>

        <p style="font-size: 13px; line-height: 1.6; color: #666; margin-top: 40px; border-top: 1px solid #f9f9f9; padding-top: 20px;">
          Thank you for choosing Miraluxe. We look forward to curating your next acquisition. If you have any feedback, please reach out to your personal concierge.
        </p>

        <div style="text-align: center; margin-top: 50px; border-top: 1px solid #f0e6d2; padding-top: 30px;">
          <p style="font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 2px;">Experience the Extraordinary</p>
          <p style="font-size: 9px; color: #ccc; margin-top: 10px;">&copy; ${new Date().getFullYear()} MiraLuxe Archives</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Success notification sent to ${order.customer?.email}`);
  } catch (error) {
    console.error("❌ Mailer Error:", error.message);
    throw error;
  }
};

module.exports = { sendOrderDeliveredMail };