const express = require("express");
const router = express.Router();
const {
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
  fetchArchive
} = require("../controllers/order.controller");

router.post("/verify", verifyOrder);
router.get("/allorders", getAllOrders);
router.get("/accepted-orders", getAcceptedOrders);
router.post("/process/:id", processOrder);
// router.post("/accept-all", acceptAll);
router.post("/accept-one/:id", acceptOne);
router.post("/reject-one/:id", rejectOne);
router.get("/pending", getAllOrderspending);
router.get("/sorted-all", getSortedOrders);
router.post("/dispatch/:id", dispatchOrder);
router.get("/delivered-all",getDeliveredOrders )
router.post("/archive/:id", archiveOrder)
router.get("/archived-all", fetchArchive)
module.exports = router;
