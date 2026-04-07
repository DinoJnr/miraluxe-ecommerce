const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "philipadebiyi2@gmail.com",
    pass: process.env.EMAIL_PASS, 
  },
});

const sendOnDeliveringMail = async (order) => {
  
  const displayOrderId = order.orderId || (order._id ? order._id.toString().slice(-8).toUpperCase() : "N/A");

  
  const customerName = order.customer?.fullName || 
                       (order.customer?.firstname ? `${order.customer.firstname} ${order.customer.lastname}` : "Valued Client");

  const city = order.customer?.city || "your destination";
  const state = order.customer?.state || "";

  
  const itemSummary = order.items.map(item => {
    const qty = item.qty || item.quantity || 1;
    const price = item.price || 0;
    const size = item.size || 'Standard';
    
    return `
      <div style="display: flex; justify-content: space-between; font-size: 13px; margin-top: 10px; border-bottom: 1px solid #f9f9f9; padding-bottom: 5px;">
        <span style="color: #333;">${qty}x ${item.name} <small style="color: #999;">(${size})</small></span>
        <span style="color: #9D8461; font-weight: bold;">₦${price.toLocaleString()}</span>
      </div>
    `;
  }).join('');

  const mailOptions = {
    from: '"MiraLuxe Concierge" <philipadebiyi2@gmail.com>',
    to: order.customer?.email || order.email,
    subject: `Your Selection is En Route: #${displayOrderId}`,
    html: `
      <div style="font-family: 'Georgia', serif; color: #1a1a1a; max-width: 600px; margin: auto; border: 1px solid #f0e6d2; padding: 40px; background-color: #ffffff;">
        <div style="text-align: center; margin-bottom: 40px;">
          <h1 style="text-transform: uppercase; letter-spacing: 5px; font-weight: 300; font-size: 24px; margin: 0;">MiraLuxe</h1>
          <p style="text-transform: uppercase; font-size: 10px; color: #9D8461; letter-spacing: 3px; margin-top: 5px;">Luxury Fulfillment</p>
        </div>

        <p style="font-style: italic; font-size: 16px;">Dear ${customerName},</p>
        
        <p style="line-height: 1.6; font-size: 14px; color: #444;">
          Your curated selection is now in the final stage of its journey. Our logistics partners have secured your package, and it is currently <strong style="color: #000;">en route</strong> to your destination.
        </p>

        <div style="background-color: #F9F6F2; padding: 25px; margin: 30px 0; border-left: 3px solid #9D8461;">
          <p style="margin: 0; font-size: 11px; text-transform: uppercase; color: #9D8461; font-weight: bold;">Tracking ID</p>
          <p style="margin: 5px 0 0 0; font-family: monospace; font-size: 18px; color: #1a1a1a;">#${displayOrderId}</p>
          
          <p style="margin: 20px 0 0 0; font-size: 11px; text-transform: uppercase; color: #9D8461; font-weight: bold;">Destination</p>
          <p style="margin: 5px 0 0 0; font-size: 13px; color: #1a1a1a;">${city}${state ? `, ${state}` : ""}</p>
        </div>

        <div style="margin: 30px 0;">
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #eee; padding-bottom: 10px; color: #888;">Manifest Summary</p>
          ${itemSummary}
          <div style="text-align: right; margin-top: 15px;">
             <p style="font-size: 11px; text-transform: uppercase; color: #999; margin-bottom: 0;">Total Value</p>
             <p style="font-size: 18px; color: #1a1a1a; margin-top: 5px;">₦${(order.totalAmount || 0).toLocaleString()}</p>
          </div>
        </div>

        <p style="font-size: 13px; line-height: 1.6; color: #666; margin-top: 40px;">
          Please ensure someone is available at the provided address to receive the delivery. For further assistance, contact your dedicated curator.
        </p>

        <div style="text-align: center; margin-top: 50px; border-top: 1px solid #f0e6d2; padding-top: 30px;">
          <p style="font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 2px;">Experience the Extraordinary</p>
          <p style="font-size: 9px; color: #ccc; margin-top: 10px;">&copy; ${new Date().getFullYear()} MiraLuxe Archives</p>
        </div>
      </div>
    `,
  };

  
  return transporter.sendMail(mailOptions);
};

module.exports = { sendOnDeliveringMail };