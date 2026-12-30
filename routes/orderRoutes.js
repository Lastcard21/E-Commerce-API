import express from "express";
import {
  placeOrder,
  getMyOrders,
  updateOrderStatus,
  cancelMyOrder
} from "../controllers/orderController.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, placeOrder);
router.get("/", authMiddleware, getMyOrders);
router.patch("/:id", authMiddleware, authorizeRoles("admin"), updateOrderStatus);
router.patch("/:id/cancel", authMiddleware, cancelMyOrder);

export default router;