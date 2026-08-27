import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, unique: true, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "" },
  city: { type: String, default: "Delhi", trim: true },
  state: { type: String, default: "Delhi", trim: true },
  businessName: { type: String, default: "Personal Store", trim: true },
  shippingAddress: { type: String, default: "Not specified", trim: true },
  zipCode: { type: String, default: "110001", trim: true },
  country: { type: String, default: "India", trim: true },
  currency: { type: String, required: true, default: "INR (₹)" },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", userSchema);