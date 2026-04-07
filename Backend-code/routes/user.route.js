const express = require("express");
const router = express.Router();

const {
  sendInquiry,
  getPendingInquiries,
  handleConciergeReply,
  getResolvedInquiries,
} = require("../controllers/user.controller");
router.post("/inquiry", sendInquiry);

router.get("/inquiriespending", getPendingInquiries);
router.put("/inquiry/:id", handleConciergeReply);
router.get("/inquiriesresolved", getResolvedInquiries);
module.exports = router;
