
import express from "express";

import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} from "../controllers/orderController.js";

import {
  protect,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer routes
router.post("/", protect, createOrder);

router.get(
  "/my-orders",
  protect,
  getMyOrders
);

// Admin routes
router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllOrders
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("admin"),
  updateOrderStatus
);

export default router;
