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

export default productList;