import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "" },
  city: { type: String, required: true },
  state: { type: String, required: true },
  businessName: { type: String, required: true },
  shippingAddress: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: String, required: true },
  currency: { type: String, required: true, default: "INR (₹)" },
  isVerified: { type: Boolean, default: false },
  resetPasswordOtp: { type: String, default: "" },
  resetPasswordOtpExpiry: { type: Date }
}, { timestamps: true });

export default mongoose.model("User", userSchema);