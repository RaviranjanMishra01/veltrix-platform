import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        category: {
            type: String,
            required: true,
            enum: ["Mobiles", "Cars", "Bikes", "Electronics", "Furniture", "Fashion", "Books", "Pets"]
        },
        condition: {
            type: String,
            default: "Used"
        },
        brand: {
            type: String,
            default: ""
        },
        images: {
            type: [String],
            default: []
        },
        image: {
            type: String,
            default: ""
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        city: {
            type: String,
            default: ""
        },
        state: {
            type: String,
            default: ""
        },
        isNegotiable: {
            type: Boolean,
            default: false
        },
        deliveryType: {
            type: String,
            default: "Cash on Delivery"
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", productSchema);
export default Product;