const express = require("express");
const router = express.Router();

// FIXED PATH (same folder)
const { createOrder, getOrders } = require("./OrderController");

router.post("/", createOrder);
router.get("/", getOrders);

module.exports = router;