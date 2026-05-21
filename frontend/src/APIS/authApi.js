import axios from "axios";

/*
  Central Axios Instance
*/

const API = axios.create({
    baseURL: "https://veltrix-platform-x8uh.onrender.com",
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

export const UserPrivateProducts = async () =>{
    const res = await API.get(
        "/api/dashboard/products-count"
    );
    return res;
}

export default API;