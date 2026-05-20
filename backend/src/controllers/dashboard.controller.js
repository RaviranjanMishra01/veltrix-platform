import Product from "../models/product.model.js";


export const getDashboard = async (req, res) => {
    try {
        // req.user contains the logged-in user's data
        res.status(200).json({
            success: true,
            user: req.user,
            message: "Welcome to your dashboard!"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//  Get user profile
export const getUserProfile = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            user: req.user
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Upload a new product
export const uploadProduct = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;

        if (!name || !description || !price || !category) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const newProduct = await Product.create({
            name,
            description,
            price,
            category,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Product uploaded successfully",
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
export const getUserProductsCount = async (req, res) => {

    try {

        const totalProducts = await Product.countDocuments({
            createdBy: req.user._id
        });

        res.status(200).json({
            success: true,
            totalProducts
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
