import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  shippingAddress: {
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    zipCode: { type: String, default: "" },
    country: { type: String, default: "" }
  },
  paymentStatus: {
    type: String,
    default: "Paid" // "Paid", "Released"
  },
  fulfillmentStatus: {
    type: String,
    default: "Pending Acceptance" // "Pending Acceptance", "Accepted", "Shipped", "Delivered"
  },
  deliveryStatus: {
    type: String,
    default: "Pending Shipment" // "Pending Shipment", "In Transit", "Delivered"
  }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
