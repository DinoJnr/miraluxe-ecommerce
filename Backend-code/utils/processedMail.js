const nodemailer = require("nodemailer");


const sendProcessedEmail = async (customer, items, totalAmount, orderRef) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
       
        user: "philipadebiyi2@gmail.com", 
        pass: process.env.EMAIL_PASS, 
      },
    });


    const itemRows = items.map(item => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #f0f0f0;">
          <img src="${item.image || (item.images && item.images[0])}" alt="${item.name}" style="width: 50px; height: 65px; object-fit: cover; border-radius: 2px;" />
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #f0f0f0;">
          <div style="font-weight: bold; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">${item.name}</div>
          <div style="font-size: 10px; color: #888; margin-top: 4px;">Size: ${item.size || item.userSelectedSize || 'OS'}</div>
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: center; font-size: 12px;">${item.qty || item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: right; font-size: 12px; font-weight: bold;">₦${Number(item.price).toLocaleString()}</td>
      </tr>
    `).join("");

    const mailOptions = {
      from: '"MiraLuxe Curator" <philipadebiyi2@gmail.com>',
      to: customer.email,
      subject: `PROCESSED: Order #${orderRef}`,
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 20px auto; color: #1a1a1a; border: 1px solid #e8e8e8; padding: 50px; line-height: 1.6;">
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="font-style: italic; font-weight: normal; font-size: 28px; margin: 0;">MiraLuxe</h1>
            <p style="text-transform: uppercase; letter-spacing: 4px; font-size: 9px; color: #9D8461; margin-top: 5px;">The Sorting Chamber</p>
          </div>

          <p style="font-size: 15px;">Dear ${customer.firstname || customer.fullName || 'Valued Client'},</p>
          <p style="font-size: 14px; color: #444;">Your selection has been successfully processed and prepared for the next stage of fulfillment. Please find the finalized manifest below:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 30px 0;">
            <thead>
              <tr style="background-color: #fafafa; border-top: 1px solid #1a1a1a; border-bottom: 1px solid #1a1a1a;">
                <th style="padding: 12px; text-align: left; font-size: 10px; text-transform: uppercase; letter-spacing: 1px;">Item</th>
                <th style="padding: 12px; text-align: left; font-size: 10px; text-transform: uppercase; letter-spacing: 1px;">Details</th>
                <th style="padding: 12px; text-align: center; font-size: 10px; text-transform: uppercase; letter-spacing: 1px;">Qty</th>
                <th style="padding: 12px; text-align: right; font-size: 10px; text-transform: uppercase; letter-spacing: 1px;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${itemRows}
            </tbody>
          </table>

          <div style="text-align: right; margin-top: 20px; border-top: 2px solid #f9f9f9; padding-top: 15px;">
            <p style="font-size: 11px; text-transform: uppercase; color: #888; margin: 0;">Grand Total</p>
            <p style="font-size: 22px; font-style: italic; color: #9D8461; margin: 5px 0 0 0;">₦${totalAmount.toLocaleString()}</p>
          </div>

          <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #777; text-align: center;">
            <p>Thank you for your continued patronage.</p>
            <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px;">— Miraluxe Management</p>
          </div>
        </div>
      `,
    };

    return await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Mailer Utility Error:", error);
    throw error;
  }
};


module.exports = { sendProcessedEmail };