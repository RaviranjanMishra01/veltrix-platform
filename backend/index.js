// External packages
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Internal imports
import db_connect from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import dashboardRoutes from "./src/routes/dashboard.routes.js"
import productList, { getProductById } from "./src/controllers/productListed.controller.js";

const app = express();

// Trust proxy setup for secure cookies behind reverse proxies (like Render)
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// Middlewares
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());

const allowedOrigins = [
  "http://localhost:5173",
  "https://veltrix-platform-pearl.vercel.app",
];
if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Routes
app.get("/", (req, res) => {
  res.json({ message: "API running" });
});

app.get("/api/allProducts", productList)
app.get("/api/products/:productId", getProductById);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);

// DB connect
db_connect();

// Server start
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});