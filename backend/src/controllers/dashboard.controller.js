import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Wishlist from "../models/wishlist.model.js";

export const getDashboard = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.status(200).json({
            success: true,
            user,
            message: "Welcome to your dashboard!"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const uploadProduct = async (req, res) => {
    try {
        const { title, description, price, category, condition, brand, images, city, state, isNegotiable, deliveryType } = req.body;

        // 1. Data existence check
        if (title === undefined || description === undefined || price === undefined || category === undefined) {
            return res.status(400).json({
                success: false,
                message: "Title, Description, Price, and Category are required fields."
            });
        }

        // 2. String validations
        if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Title must be a text description between 3 and 100 characters."
            });
        }
        if (typeof description !== "string" || description.trim().length < 10 || description.trim().length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Description must be a text description between 10 and 2000 characters."
            });
        }
        if (typeof category !== "string") {
            return res.status(400).json({
                success: false,
                message: "Category must be a text value."
            });
        }
        
        const allowedCategories = ["Mobiles", "Cars", "Bikes", "Electronics", "Furniture", "Fashion", "Books", "Pets"];
        if (!allowedCategories.includes(category)) {
            return res.status(400).json({
                success: false,
                message: `Category must be one of: ${allowedCategories.join(", ")}.`
            });
        }

        // 3. Number validation
        const numericPrice = Number(price);
        if (isNaN(numericPrice) || numericPrice < 0) {
            return res.status(400).json({
                success: false,
                message: "Price must be a valid number greater than or equal to 0."
            });
        }

        // 4. Condition validation
        const allowedConditions = ["New", "Like New", "Good", "Used", "Fair"];
        if (condition && !allowedConditions.includes(condition)) {
            return res.status(400).json({
                success: false,
                message: `Condition must be one of: ${allowedConditions.join(", ")}.`
            });
        }

        // 5. Brand, City, State validation
        if (brand !== undefined && typeof brand !== "string") {
            return res.status(400).json({ success: false, message: "Brand must be a text value." });
        }
        if (city !== undefined && typeof city !== "string") {
            return res.status(400).json({ success: false, message: "City must be a text value." });
        }
        if (state !== undefined && typeof state !== "string") {
            return res.status(400).json({ success: false, message: "State must be a text value." });
        }

        // 6. Boolean check
        if (isNegotiable !== undefined && typeof isNegotiable !== "boolean") {
            return res.status(400).json({ success: false, message: "Negotiable status must be true or false." });
        }

        // 7. Image check
        if (images !== undefined && (!Array.isArray(images) || !images.every(img => typeof img === "string"))) {
            return res.status(400).json({ success: false, message: "Images must be an array of base64 image strings." });
        }

        if (images && images.length > 4) {
            return res.status(400).json({ success: false, message: "You can only upload up to 4 images per product listing." });
        }

        const newProduct = await Product.create({
            title: title.trim(),
            description: description.trim(),
            price: numericPrice,
            category,
            condition: condition || "Used",
            brand: brand ? brand.trim() : "",
            images: images || [],
            image: images && images.length > 0 ? images[0] : "",
            seller: req.user._id,
            city: city ? city.trim() : (req.user.city || ""),
            state: state ? state.trim() : (req.user.state || ""),
            isNegotiable: !!isNegotiable,
            deliveryType: deliveryType || "Cash on Delivery"
        });

        res.status(201).json({
            success: true,
            message: "Product listed successfully",
            product: newProduct
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// how much product user has uploaded
export const getUserProducts = async (req, res) => {
    try {
        const products = await Product.find({
            seller: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
    try {
        const { fullName, phone, city, state, avatar, businessName, shippingAddress, zipCode, country, currency } = req.body;
        
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        if (fullName) user.name = fullName;
        if (phone !== undefined) user.phone = phone;
        if (city) user.city = city;
        if (state) user.state = state;
        if (avatar !== undefined) user.avatar = avatar;
        if (businessName) user.businessName = businessName;
        if (shippingAddress) user.shippingAddress = shippingAddress;
        if (zipCode) user.zipCode = zipCode;
        if (country) user.country = country;
        if (currency) user.currency = currency;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Wishlist - Get
export const getWishlist = async (req, res) => {
    try {
        let wishlist = await Wishlist.findOne({ user: req.user._id }).populate("products");
        if (!wishlist) {
            wishlist = await Wishlist.create({ user: req.user._id, products: [] });
        }
        res.status(200).json({
            success: true,
            products: wishlist.products
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Wishlist - Add
export const addToWishlist = async (req, res) => {
    try {
        const { productId } = req.body;
        if (!productId) {
            return res.status(400).json({ success: false, message: "Product ID is required" });
        }

        let wishlist = await Wishlist.findOne({ user: req.user._id });
        if (!wishlist) {
            wishlist = await Wishlist.create({ user: req.user._id, products: [productId] });
        } else {
            if (!wishlist.products.includes(productId)) {
                wishlist.products.push(productId);
                await wishlist.save();
            }
        }

        res.status(200).json({
            success: true,
            message: "Added to wishlist successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Wishlist - Remove
export const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;
        let wishlist = await Wishlist.findOne({ user: req.user._id });
        if (wishlist) {
            wishlist.products = wishlist.products.filter(id => id.toString() !== productId);
            await wishlist.save();
        }
        res.status(200).json({
            success: true,
            message: "Removed from wishlist successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Purchases - Get
export const getUserPurchases = async (req, res) => {
    try {
        const purchases = await Order.find({ buyer: req.user._id })
            .populate("product")
            .populate("seller")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            purchases
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Sales - Get
export const getUserSales = async (req, res) => {
    try {
        const sales = await Order.find({ seller: req.user._id })
            .populate("product")
            .populate("buyer")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            sales
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Purchase - Buy Product
export const purchaseProduct = async (req, res) => {
    try {
        const { productId, shippingAddress } = req.body;
        if (!productId) {
            return res.status(400).json({ success: false, message: "Product ID is required" });
        }

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        const sellerId = product.seller;

        const newOrder = await Order.create({
            product: productId,
            buyer: req.user._id,
            seller: sellerId,
            price: product.price,
            shippingAddress: shippingAddress || {
                address: "COD Area Destination",
                city: req.user.city || "Delhi",
                state: req.user.state || "Delhi",
                zipCode: "110001",
                country: "India"
            },
            paymentStatus: "COD - Unpaid",
            fulfillmentStatus: "Pending Acceptance",
            deliveryStatus: "Pending Shipment"
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully with Cash on Delivery!",
            order: newOrder
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Accept Order - Seller accepts order
export const acceptOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findOne({ _id: orderId, seller: req.user._id });
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found or unauthorized" });
        }
        if (order.fulfillmentStatus !== "Pending Acceptance") {
            return res.status(400).json({ success: false, message: `Order cannot be accepted in its current status: ${order.fulfillmentStatus}` });
        }
        order.fulfillmentStatus = "Accepted";
        order.deliveryStatus = "Pending Shipment";
        await order.save();
        res.status(200).json({ success: true, message: "Order accepted successfully", order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Ship Order - Seller starts shipping
export const shipOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findOne({ _id: orderId, seller: req.user._id });
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found or unauthorized" });
        }
        if (order.fulfillmentStatus !== "Accepted") {
            return res.status(400).json({ success: false, message: `Order cannot be shipped in its current status: ${order.fulfillmentStatus}` });
        }
        order.fulfillmentStatus = "Shipped";
        order.deliveryStatus = "In Transit";
        await order.save();
        res.status(200).json({ success: true, message: "Order marked as shipped", order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Receive Order - Buyer receives product and releases payment
export const receiveOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findOne({ _id: orderId, buyer: req.user._id });
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found or unauthorized" });
        }
        if (order.fulfillmentStatus !== "Shipped") {
            return res.status(400).json({ success: false, message: `Order delivery can only be confirmed once it has been shipped. Current status: ${order.fulfillmentStatus}` });
        }
        order.fulfillmentStatus = "Delivered";
        order.paymentStatus = "Released";
        order.deliveryStatus = "Delivered";
        await order.save();
        res.status(200).json({ success: true, message: "Delivery confirmed and payment released to seller!", order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Product
export const deleteProduct = async (req, res) => {
    try {
        const { productId } = req.params;
        const product = await Product.findOneAndDelete({ _id: productId, seller: req.user._id });
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found or unauthorized to delete"
            });
        }
        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};