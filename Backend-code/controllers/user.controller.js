const Inquiry = require("../models/Inquiry.model");
const nodemailer = require("nodemailer");
const SortedInquiry = require("../models/SortedInquiry.model");
const sendInquiry = async (req, res) => {
  try {
    const { firstName, lastName, email, subject, message } = req.body;

    if (!firstName || !lastName || !email || !message) {
      return res
        .status(400)
        .json({ message: "Please fill in all required fields." });
    }

    const newInquiry = new Inquiry({
      firstName,
      lastName,
      email,
      subject,
      message,
    });

    await newInquiry.save();

    res.status(201).json({
      success: true,
      message: "Your message has been delivered to the Atelier concierge.",
    });
  } catch (error) {
    console.error("Inquiry Error:", error);
    res.status(500).json({ message: "System error. Please try again later." });
  }
};
const getPendingInquiries = async (req, res) => {
  try {
    console.log("🔍 Concierge scanning for pending dossiers...");

  
    const inquiries = await Inquiry.find({ status: "Pending" }).sort({
      createdAt: -1,
    });

    console.log(`✅ Scan Complete: ${inquiries.length} inquiries found.`);

    res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries: inquiries,
    });
  } catch (error) {
    console.error("❌ Backend Crash in getPendingInquiries:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error: Archive access failed.",
      error: error.message,
    });
  }
};

const handleConciergeReply = async (req, res) => {
  try {
    const { id } = req.params;
    const { reply } = req.body; 

    
    const pending = await Inquiry.findById(id);
    if (!pending) {
      return res.status(404).json({ success: false, message: "Dossier not found in Pending tray." });
    }

  
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

  
    await transporter.sendMail({
      from: `"MiraLuxe Concierge" <${process.env.EMAIL_USER}>`,
      to: pending.email,
      subject: `Re: ${pending.subject} - MiraLuxe Atelier`,
      html: `
        <div style="font-family: 'Georgia', serif; color: #1a1a1a; max-width: 600px; margin: auto; border: 1px solid #f0f0f0; padding: 40px;">
          <h1 style="text-align: center; font-style: italic; color: #9D8461;">MiraLuxe</h1>
          <p>Dear ${pending.firstName} ${pending.lastName},</p>
          <p>Thank you for reaching out to the Atelier. Regarding your inquiry on <strong>${pending.subject}</strong>:</p>
          <blockquote style="background: #f9f6f2; padding: 15px; border-left: 3px solid #9D8461; font-style: italic;">
            "${pending.message}"
          </blockquote>
          <p style="line-height: 1.6; margin-top: 30px;">${reply}</p>
          <p style="margin-top: 40px; font-size: 12px; color: #666;">
            Best Regards,<br /><strong>The MiraLuxe Concierge Team</strong>
          </p>
        </div>`
    });

    
    const archivedDossier = new SortedInquiry({
      firstName: pending.firstName,
      lastName: pending.lastName,
      email: pending.email,
      subject: pending.subject,
      originalMessage: pending.message,
      conciergeReply: reply, 
      originalDate: pending.createdAt
    });
    await archivedDossier.save();

   
    await Inquiry.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Reply sent and dossier moved to Sorted Archives."
    });

  } catch (error) {
    console.error("Migration Error:", error);
    res.status(500).json({ success: false, message: "System error during archive migration." });
  }
};


const getResolvedInquiries = async (req, res) => {
 try {
    const sorted = await SortedInquiry.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: sorted.length,
      inquiries: sorted
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not access archives." });
  }
};
module.exports = {
  sendInquiry,
  getPendingInquiries,
  handleConciergeReply,
  getResolvedInquiries,
};
