import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";



const router = express.Router()
import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

router.post(
    "/",
    authMiddleware,
    authorizeRoles("admin"),
    createProduct
);
router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);
router.put(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    updateProduct
);
router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    deleteProduct
);

export default router;