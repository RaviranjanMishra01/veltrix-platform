import axios from "axios";

/*
  Central Axios Instance
*/

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
    withCredentials: true,
});

/*
  AUTH APIs
*/

// Register
export const registerUser = async (data) => {
    const res = await API.post(
        "/api/auth/register",
        data
    );

    return res.data;
};

// Login
export const loginUser = async (data) => {
    const res = await API.post(
        "/api/auth/login",
        data
    );

    return res.data;
};

// Logout
export const logoutUser = async () => {
    const res = await API.post(
        "/api/auth/logout"
    );

    return res.data;
};

// Forgot Password
export const forgotPassword = async (
    email
) => {
    const res = await API.post(
        "/api/auth/forgot-password",
        {
            email,
        }
    );

    return res.data;
};

// Reset Password
export const resetPassword = async (email, otp, newPassword) => {
    const res = await API.post(
        "/api/auth/reset-password",
        {
            email,
            otp,
            newPassword
        }
    );

    return res.data;
};

// Get Current Logged In User
export const getCurrentUser = async () => {
    const res = await API.get(
        "/api/auth/me"
    );

    return res.data;
};

/*
  DASHBOARD APIs
*/

// Dashboard Data
export const getDashboard = async () => {
    const res = await API.get(
        "/api/dashboard/dashboard"
    );

    return res.data;
};

export const uploadProduct = async (data) => {
    const res = await API.post(
        "/api/dashboard/uploadProduct",
        data
    );
    return res.data;
};

// User Profile
export const getUserProfile = async () => {
    const res = await API.get(
        "/api/dashboard/profile"
    );

    return res.data;
}; 


export const AllProducts = async () =>{
    const res = await API.get(
        "/api/allProducts"
    );

    return res.data;
}

export const getProductDetail = async (productId) => {
    const { data } = await API.get(`/api/products/${productId}`);
    return data;
};

export const getUserPrivateProducts = async () => {
    const { data } = await API.get("/api/dashboard/products");

    return data;
};

// Update user profile
export const updateUserProfile = async (profileData) => {
    const { data } = await API.put("/api/dashboard/profile", profileData);
    return data;
};

// Delete a product listing
export const deleteProduct = async (productId) => {
    const { data } = await API.delete(`/api/dashboard/products/${productId}`);
    return data;
};

// Get wishlist items
export const getWishlist = async () => {
    const { data } = await API.get("/api/dashboard/wishlist");
    return data;
};

// Add product to wishlist
export const addToWishlist = async (productId) => {
    const { data } = await API.post("/api/dashboard/wishlist", { productId });
    return data;
};

// Remove product from wishlist
export const removeFromWishlist = async (productId) => {
    const { data } = await API.delete(`/api/dashboard/wishlist/${productId}`);
    return data;
};

// Fetch buyer purchased orders
export const getUserPurchases = async () => {
    const { data } = await API.get("/api/dashboard/purchases");
    return data;
};

// Fetch seller store sales
export const getUserSales = async () => {
    const { data } = await API.get("/api/dashboard/sales");
    return data;
};

// Buy a product (Simulate database order creation with custom shipping address)
export const purchaseProduct = async (productId, shippingAddress) => {
    const { data } = await API.post("/api/dashboard/purchase", { productId, shippingAddress });
    return data;
};

// Accept an order (Seller)
export const acceptOrder = async (orderId) => {
    const { data } = await API.put(`/api/dashboard/orders/${orderId}/accept`);
    return data;
};

// Ship an order (Seller)
export const shipOrder = async (orderId) => {
    const { data } = await API.put(`/api/dashboard/orders/${orderId}/ship`);
    return data;
};

// Confirm order received (Buyer)
export const receiveOrder = async (orderId) => {
    const { data } = await API.put(`/api/dashboard/orders/${orderId}/receive`);
    return data;
};

export default API;