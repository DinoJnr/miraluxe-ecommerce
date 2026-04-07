const mongoose = require("mongoose");

const sortedInquirySchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  subject: String,
  originalMessage: String, 
  conciergeReply: String,   
  originalDate: Date,       
  resolvedAt: {             
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model("SortedInquiry", sortedInquirySchema);