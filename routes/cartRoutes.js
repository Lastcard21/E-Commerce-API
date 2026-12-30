import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity
} from "../controllers/cartController.js";
import { authMiddleware } from "../middleware/authMiddleware.js"


const router = express.Router();

router.post("/", authMiddleware, addToCart);
router.get("/", authMiddleware, getCart);
router.delete("/:productId", authMiddleware, removeFromCart);
router.put("/:productId", authMiddleware, updateCartQuantity);

export default router;