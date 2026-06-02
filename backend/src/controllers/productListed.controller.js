import Product from "../models/product.model.js";

const productList = async (req, res) => {
    try {
        // Fetch all products
        const allProducts = await Product.find();

        // Send response
        res.status(200).json({
            success: true,
            count: allProducts.length,
            data: allProducts,  
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.productId).populate("seller", "name email phone avatar city state isVerified");
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export default productList;