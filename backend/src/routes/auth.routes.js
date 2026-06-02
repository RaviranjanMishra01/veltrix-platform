import express from "express";
import { register, login, forgotPassword, resetPassword, logout ,getMe } from "../controllers/auth.controller.js";
import protect from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/logout", logout);
router.get("/me", protect, getMe);

export default router;