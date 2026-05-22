const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/adminAuth");
const auth = require("../middleware/authMiddleware"); // normal JWT
const {
  createOrder,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/Order");

router.post("/create", auth, createOrder);
router.get("/admin", adminAuth, getAllOrders);
router.put("/status/:id", adminAuth, updateOrderStatus);

module.exports = router;
