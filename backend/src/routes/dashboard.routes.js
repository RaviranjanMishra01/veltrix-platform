import express from "express";

import protect from "../middleware/auth.middleware.js";
import { getDashboard, getUserProfile , uploadProduct , getUserProductsCount } from "../controllers/dashboard.controller.js";

const router = express.Router();

// All dashboard routes are protected
router.get("/dashboard", protect, getDashboard);
router.get("/profile", protect, getUserProfile);
router.post("/uploadProduct", protect, uploadProduct);
router.get("/products-count", protect, getUserProductsCount);
export default router;