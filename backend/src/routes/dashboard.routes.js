import express from "express";

import protect from "../middleware/auth.middleware.js";
import { 
  getDashboard, 
  getUserProfile, 
  uploadProduct, 
  getUserProducts,
  updateUserProfile,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  getUserPurchases,
  getUserSales,
  purchaseProduct,
  deleteProduct,
  acceptOrder,
  shipOrder,
  receiveOrder
} from "../controllers/dashboard.controller.js";

const router = express.Router();

// All dashboard routes are protected
router.get("/dashboard", protect, getDashboard);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.post("/uploadProduct", protect, uploadProduct);
router.get("/products", protect, getUserProducts);
router.delete("/products/:productId", protect, deleteProduct);

// Wishlist
router.get("/wishlist", protect, getWishlist);
router.post("/wishlist", protect, addToWishlist);
router.delete("/wishlist/:productId", protect, removeFromWishlist);

// Orders / purchases / sales
router.get("/purchases", protect, getUserPurchases);
router.get("/sales", protect, getUserSales);
router.post("/purchase", protect, purchaseProduct);
router.put("/orders/:orderId/accept", protect, acceptOrder);
router.put("/orders/:orderId/ship", protect, shipOrder);
router.put("/orders/:orderId/receive", protect, receiveOrder);

export default router;