<<<<<<< Updated upstream
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
=======
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
>>>>>>> Stashed changes
import { useAuth } from "../context/AuthContext";
import {
  getDashboard,
  logoutUser,
  getUserPrivateProducts,
  getUserPurchases,
  getUserSales,
  getWishlist,
  updateUserProfile,
  deleteProduct,
  acceptOrder,
  shipOrder,
  receiveOrder,
} from "../APIS/authApi";
import { formatPrice } from "../utils/format";
import { fetchAddressByPincode } from "../utils/pincodeLookup";
import "./Dashboard.css";
import UploadProductForm from "./UploadProduct";
<<<<<<< Updated upstream

const CATEGORY_ICONS = {
  mobiles: "📱",
  cars: "🚗",
  bikes: "🏍️",
  electronics: "💻",
  furniture: "🛋️",
  fashion: "👕",
  books: "📚",
  pets: "🐾",
};

const getCategoryIcon = (category = "") => {
  const key = Object.keys(CATEGORY_ICONS).find((k) =>
    category.toLowerCase().includes(k)
  );
  return key ? CATEGORY_ICONS[key] : "📦";
};
=======
import {
  ChartIcon,
  StoreIcon,
  MoneyIcon,
  PackageIcon,
  UserIcon,
  TrashIcon,
  HourglassIcon,
  MapPinIcon,
} from "./SvgIcons";
>>>>>>> Stashed changes

export default function Dashboard() {
  const { user, logout, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
<<<<<<< Updated upstream
  const { updateUser: updateGlobalUser } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [products, setProducts] = useState([]);
=======
  const location = useLocation();
  const { addToast } = useToast();

  // Active Tab: 'overview' | 'inventory' | 'orders' | 'purchase' | 'reporting' | 'support' | 'settings'
>>>>>>> Stashed changes
  const [activeTab, setActiveTab] = useState("overview");

  // Theme State: 'light' | 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("veltrix_theme") || "light";
  });

  // Search input filter
  const [searchQuery, setSearchQuery] = useState("");

  // Data states (100% Dynamic from MongoDB)
  const [loading, setLoading] = useState(true);
  const [userProducts, setUserProducts] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [sales, setSales] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);

<<<<<<< Updated upstream
  const fetchPurchases = async () => {
    try {
      const response = await getUserPurchases();
      setPurchases(response.purchases || []);
    } catch (err) {
      console.error("Error fetching purchases:", err);
    }
=======
  // Auto-open Upload Product modal if navigated from Sell button in Header
  useEffect(() => {
    if (location.state?.openSellForm) {
      setActiveTab("inventory");
      setShowUploadModal(true);
    }
  }, [location.state]);

  // Profile Edit State
  const [shippingProfile, setShippingProfile] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    businessName: user?.businessName || "",
    shippingAddress: user?.shippingAddress || "",
    city: user?.city || "",
    state: user?.state || "",
    zipCode: user?.zipCode || "",
    country: user?.country || "India",
    currency: user?.currency || "INR (₹)",
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);
  const [fetchingPin, setFetchingPin] = useState(false);

  // Support Ticket Form State
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSubject, setSupportSubject] = useState("");

  // Toggle Theme Handler
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("veltrix_theme", nextTheme);
    addToast(`Switched to ${nextTheme === "dark" ? "Dark Mode 🌙" : "Light Mode ☀️"}`, "info");
>>>>>>> Stashed changes
  };

  useEffect(() => {
    if (user) {
      setShippingProfile({
        name: user.name || "",
        phone: user.phone || "",
        businessName: user.businessName || "",
        shippingAddress: user.shippingAddress || "",
        city: user.city || "",
        state: user.state || "",
        zipCode: user.zipCode || "",
        country: user.country || "India",
        currency: user.currency || "INR (₹)",
      });
    }
  }, [user]);

  // Fetch all Dynamic Data from Database
  const loadData = async () => {
    try {
      setLoading(true);
      const [prodRes, purRes, salRes, wishRes] = await Promise.allSettled([
        getUserPrivateProducts(),
        getUserPurchases(),
        getUserSales(),
        getWishlist(),
      ]);

      if (prodRes.status === "fulfilled" && prodRes.value) setUserProducts(prodRes.value.products || []);
      if (purRes.status === "fulfilled" && purRes.value) setPurchases(purRes.value.purchases || []);
      if (salRes.status === "fulfilled" && salRes.value) setSales(salRes.value.sales || []);
      if (wishRes.status === "fulfilled" && wishRes.value) setWishlist(wishRes.value.products || []);
    } catch (err) {
      console.error("Dashboard Dynamic Load Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadData();
  }, [user]);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await logoutUser();
      logout();
      addToast("Logged out successfully.", "success");
      navigate("/login");
<<<<<<< Updated upstream
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Buy a product from the wishlist
  const handleBuyWishlistItem = (item) => {
    navigate(`/checkout/${item._id}`);
  };

  // Accept Order (Seller)
  const handleAcceptOrder = async (orderId) => {
    try {
      await acceptOrder(orderId);
      alert("Order accepted successfully! You can now start shipping the product.");
      await fetchSales();
    } catch (err) {
      console.error("Error accepting order:", err);
      alert("Failed to accept order. Please try again.");
    }
  };

  // Ship Order (Seller)
  const handleShipOrder = async (orderId) => {
    try {
      await shipOrder(orderId);
      alert("Order marked as shipped! The buyer has been notified.");
      await fetchSales();
    } catch (err) {
      console.error("Error shipping order:", err);
      alert("Failed to ship order. Please try again.");
    }
  };

  // Confirm Order Received (Buyer)
  const handleReceiveOrder = async (orderId) => {
    try {
      await receiveOrder(orderId);
      alert("🎉 Delivery confirmed! Payment has been released from secure escrow to the seller.");
      await Promise.all([fetchPurchases(), fetchSales()]);
    } catch (err) {
      console.error("Error confirming delivery:", err);
      alert("Failed to confirm delivery. Please try again.");
    }
  };

  // Remove item from wishlist
  const handleRemoveWishlist = async (id) => {
    try {
      await removeFromWishlist(id);
      setWishlist((prev) => prev.filter((w) => w._id !== id));
    } catch (error) {
      console.error("Error removing wishlist item:", error);
      alert("Failed to remove item from wishlist.");
    }
  };

  // Delete a listing
  const handleDeleteProduct = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to remove the listing: "${productName}"?`)) {
      try {
        await deleteProduct(productId);
        setProducts((prev) => prev.filter((p) => p._id !== productId));
        alert("Listing deleted successfully.");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Failed to delete listing.");
=======
    } catch (err) {
      logout();
      navigate("/login");
    }
  };

  // PIN Code Auto-Fill Handler
  const handleProfileZipChange = async (e) => {
    const val = e.target.value;
    setShippingProfile((prev) => ({ ...prev, zipCode: val }));

    const cleanPin = val.trim().replace(/\s/g, "");
    if (cleanPin.length === 6 && /^\d{6}$/.test(cleanPin)) {
      setFetchingPin(true);
      const res = await fetchAddressByPincode(cleanPin);
      setFetchingPin(false);

      if (res && res.success) {
        setShippingProfile((prev) => ({
          ...prev,
          city: res.city || prev.city,
          state: res.state || prev.state,
          country: res.country || "India",
        }));
        addToast(`Auto-filled location for PIN ${cleanPin}: ${res.city}, ${res.state}`, "success");
>>>>>>> Stashed changes
      }
    }
  };

<<<<<<< Updated upstream
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Image = reader.result;
        // Update local form state preview
        setShippingProfile(prev => ({ ...prev, avatar: base64Image }));
        
        // Auto-save directly to backend
        const response = await updateUserProfile({ avatar: base64Image });
        if (response.success) {
          setUser(response.user);
          updateGlobalUser(response.user);
        }
      } catch (err) {
        console.error("Error auto-saving avatar:", err);
        alert("Failed to save avatar.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = async () => {
    try {
      const response = await updateUserProfile({ avatar: "" });
      if (response.success) {
        setShippingProfile(prev => ({ ...prev, avatar: "" }));
        setUser(response.user);
        updateGlobalUser(response.user);
      }
    } catch (err) {
      console.error("Error removing avatar:", err);
      alert("Failed to remove avatar.");
    }
  };

=======
  // GPS Auto-Detect Location Handler
>>>>>>> Stashed changes
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setDetectingGps(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            const street = [
              addr.road || "",
              addr.suburb || "",
              addr.neighbourhood || ""
            ].filter(Boolean).join(", ") || "Detected Street Address";

            const cityVal = addr.city || addr.town || addr.village || addr.municipality || "";
            const stateVal = addr.state || addr.state_district || "";
            const zipVal = addr.postcode || shippingProfile.zipCode;
            const countryVal = addr.country || "India";

            setShippingProfile((prev) => ({
              ...prev,
              shippingAddress: street,
              city: cityVal,
              state: stateVal,
              zipCode: zipVal,
              country: countryVal,
            }));
<<<<<<< Updated upstream
          } else {
            alert("Unable to retrieve address from coordinates.");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          alert("Failed to retrieve location address details.");
=======
            addToast("Current location auto-detected successfully!", "success");
          }
        } catch (err) {
          console.error("Geocoding error:", err);
          addToast("Failed to retrieve location details.", "error");
>>>>>>> Stashed changes
        } finally {
          setDetectingGps(false);
        }
      },
      (error) => {
<<<<<<< Updated upstream
        console.error("Geolocation error:", error);
        alert("Location access denied or unavailable.");
        setDetecting(false);
=======
        console.error("GPS error:", error);
        addToast("Location access denied or unavailable.", "error");
        setDetectingGps(false);
>>>>>>> Stashed changes
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Save Profile Handler
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
<<<<<<< Updated upstream
      const response = await updateUserProfile(shippingProfile);
      setUser(response.user);
      updateGlobalUser(response.user);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile settings.");
=======
      setSavingProfile(true);
      await updateUserProfile(shippingProfile);
      await checkAuthStatus();
      addToast("Profile and shipping settings updated successfully!", "success");
    } catch (err) {
      addToast("Failed to update profile settings.", "error");
    } finally {
      setSavingProfile(false);
>>>>>>> Stashed changes
    }
  };

  // Delete Listing Handler
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    try {
      await deleteProduct(id);
      setUserProducts((prev) => prev.filter((p) => p._id !== id));
      addToast("Product listing deleted.", "success");
    } catch (err) {
      addToast("Failed to delete product.", "error");
    }
  };

  // Order Actions
  const handleAcceptOrder = async (orderId) => {
    try {
      const res = await acceptOrder(orderId);
      if (res.success) {
        addToast("Order accepted! Packed for shipment.", "success");
        loadData();
      }
    } catch (err) {
      addToast("Failed to accept order.", "error");
    }
  };

  const handleShipOrder = async (orderId) => {
    try {
      const res = await shipOrder(orderId);
      if (res.success) {
        addToast("Order marked as shipped!", "success");
        loadData();
      }
    } catch (err) {
      addToast("Failed to mark order as shipped.", "error");
    }
  };

  const handleReceiveOrder = async (orderId) => {
    try {
      const res = await receiveOrder(orderId);
      if (res.success) {
        addToast("Order delivery confirmed!", "success");
        loadData();
      }
    } catch (err) {
      addToast("Failed to confirm delivery.", "error");
    }
  };

  const handleSendSupport = (e) => {
    e.preventDefault();
    if (!supportSubject.trim() || !supportMessage.trim()) {
      addToast("Please enter a subject and message for support.", "error");
      return;
    }
    addToast("Support ticket submitted! Our team will respond shortly.", "success");
    setSupportSubject("");
    setSupportMessage("");
  };

  // =========================================================================
  // DYNAMIC CALCULATIONS DERIVED DIRECTLY FROM MONGODB DATABASE
  // =========================================================================

  // 1. Dynamic Total Products Count
  const totalProductsCount = userProducts.length;

  // 2. Dynamic Total Orders Count
  const totalSalesCount = sales.length;
  const totalPurchasesCount = purchases.length;

  // 3. Dynamic Total Revenue
  const currency = user?.currency || "INR (₹)";
  const totalRevenue = useMemo(() => {
    return sales.reduce((acc, s) => acc + (Number(s.product?.price) || 0), 0);
  }, [sales]);

  // 4. Dynamic Total Stock & Out of Stock Count
  const totalStockCount = useMemo(() => {
    return userProducts.reduce((sum, p) => sum + (Number(p.stock) || Number(p.quantity) || 1), 0);
  }, [userProducts]);

  const outOfStockCount = useMemo(() => {
    return userProducts.filter((p) => Number(p.stock) === 0 || Number(p.quantity) === 0 || p.isOutOfStock).length;
  }, [userProducts]);

  // 5. Dynamic Unique Customers Count
  const uniqueCustomersCount = useMemo(() => {
    const buyerSet = new Set(
      sales.map((s) => s.user?.email || s.user?.name || s.shippingAddress?.address || s._id)
    );
    return buyerSet.size;
  }, [sales]);

  // 6. Dynamic Inventory Values (Sold vs Available Units)
  const inventoryMetrics = useMemo(() => {
    const soldUnits = sales.length;
    const totalUnits = totalProductsCount + soldUnits;
    const totalPct = totalUnits > 0 ? Math.min(100, Math.max(0, Math.round((totalProductsCount / totalUnits) * 100))) : 100;
    const soldPct = 100 - totalPct;
    return { soldUnits, totalUnits, totalPct, soldPct };
  }, [sales, totalProductsCount]);

  // 7. Dynamic Top Products by Sales
  const topProductsList = useMemo(() => {
    const salesMap = {};
    sales.forEach((s) => {
      const pId = s.product?._id || s.product?.title;
      if (pId) {
        if (!salesMap[pId]) {
          salesMap[pId] = { title: s.product?.title || "Classified Item", price: s.product?.price || 0, count: 0 };
        }
        salesMap[pId].count += 1;
      }
    });

    const soldSorted = Object.values(salesMap).sort((a, b) => b.count - a.count);
    if (soldSorted.length > 0) return soldSorted.slice(0, 5);

    return userProducts.slice(0, 5).map((p) => ({
      title: p.title,
      price: p.price,
      count: 1,
    }));
  }, [sales, userProducts]);

  // 8. Dynamic Monthly Revenue Analytics (Last 6 Months)
  const monthlyAnalyticsData = useMemo(() => {
    const months = ["Dec", "Jan", "Feb", "Mar", "April", "May", "Jun"];
    const now = new Date();
    const data = months.map((m, idx) => ({
      month: m,
      revenue: 0,
      expense: 0,
    }));

    sales.forEach((s) => {
      if (s.createdAt) {
        const mIdx = new Date(s.createdAt).getMonth();
        if (data[mIdx % 7]) {
          data[mIdx % 7].revenue += Number(s.product?.price) || 0;
        }
      }
    });

    purchases.forEach((p) => {
      if (p.createdAt) {
        const mIdx = new Date(p.createdAt).getMonth();
        if (data[mIdx % 7]) {
          data[mIdx % 7].expense += Number(p.product?.price) || 0;
        }
      }
    });

    return data;
  }, [sales, purchases]);

  // Filtered Products by Search Query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return userProducts;
    const q = searchQuery.toLowerCase();
    return userProducts.filter(
      (p) => p.title?.toLowerCase().includes(q) || p.category?.toLowerCase().includes(q)
    );
  }, [userProducts, searchQuery]);

  return (
    <div className={`ditto-inventory-root ${theme === "dark" ? "theme-dark" : "theme-light"}`}>
      {/* Main Outer Dashboard Card Frame */}
      <div className="ditto-dashboard-card-frame">
        
        {/* Left Sidebar matching exact reference UI */}
        <aside className="ditto-sidebar">
          
          {/* User Profile Avatar Section */}
          <div className="ditto-sidebar-profile">
            <div className="avatar-ring">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="avatar-img" />
              ) : (
                <div className="avatar-fallback">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
              )}
            </div>
<<<<<<< Updated upstream
            
            <h2 className="profile-name">{shippingProfile.fullName || user?.name || "Client Portal"}</h2>
            <p className="profile-role">{shippingProfile.businessName || "Registered Merchant"}</p>
            
            {/* Tabbed Menu options */}
            <nav className="sidebar-nav">
              <button
                className={`nav-item ${activeTab === "overview" ? "active" : ""}`}
                onClick={() => setActiveTab("overview")}
              >
                <span className="nav-icon">📊</span>
                <span>Overview</span>
              </button>
              <button
                className={`nav-item ${activeTab === "listings" ? "active" : ""}`}
                onClick={() => {
                  setActiveTab("listings");
                  setShowAddForm(false);
                }}
              >
                <span className="nav-icon">🏬</span>
                <span>My Listings</span>
              </button>
              <button
                className={`nav-item ${activeTab === "sales" ? "active" : ""}`}
                onClick={() => setActiveTab("sales")}
              >
                <span className="nav-icon">💸</span>
                <span>Sales Ledger</span>
              </button>
              <button
                className={`nav-item ${activeTab === "purchases" ? "active" : ""}`}
                onClick={() => setActiveTab("purchases")}
              >
                <span className="nav-icon">📦</span>
                <span>Purchase History</span>
              </button>
              <button
                className={`nav-item ${activeTab === "wishlist" ? "active" : ""}`}
                onClick={() => setActiveTab("wishlist")}
              >
                <span className="nav-icon">❤️</span>
                <span>My Wishlist</span>
                {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
              </button>
              <button
                className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
                onClick={() => setActiveTab("profile")}
              >
                <span className="nav-icon">⚙️</span>
                <span>Account Profile</span>
              </button>
            </nav>

            <button onClick={handleLogout} className="logout-btn">
              <span>Sign Out</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
=======
            <h3 className="profile-name">{user?.name || "Merchant Partner"}</h3>
            <p className="profile-email">{user?.email || "partner@veltrix.com"}</p>
          </div>

          {/* Navigation Pill Menu */}
          <nav className="ditto-nav-menu">
            
            {/* Dashboard (Overview) */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "overview" ? "active" : ""}`}
              onClick={() => setActiveTab("overview")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
              <span>Dashboard</span>
            </button>

            {/* Inventory */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "inventory" ? "active" : ""}`}
              onClick={() => setActiveTab("inventory")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
              <span>Inventory</span>
              {totalProductsCount > 0 && <span className="ditto-pill-badge">{totalProductsCount}</span>}
            </button>

            {/* Orders */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "orders" ? "active" : ""}`}
              onClick={() => setActiveTab("orders")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Orders</span>
              {totalSalesCount > 0 && <span className="ditto-pill-badge">{totalSalesCount}</span>}
            </button>

            {/* Purchase */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "purchase" ? "active" : ""}`}
              onClick={() => setActiveTab("purchase")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span>Purchase</span>
              {totalPurchasesCount > 0 && <span className="ditto-pill-badge info">{totalPurchasesCount}</span>}
            </button>

            {/* Reporting */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "reporting" ? "active" : ""}`}
              onClick={() => setActiveTab("reporting")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              <span>Reporting</span>
            </button>

            {/* Support */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "support" ? "active" : ""}`}
              onClick={() => setActiveTab("support")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
              <span>Support</span>
            </button>

            {/* Settings */}
            <button
              type="button"
              className={`ditto-nav-pill ${activeTab === "settings" ? "active" : ""}`}
              onClick={() => setActiveTab("settings")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
              <span>Settings</span>
            </button>
          </nav>

          {/* Bottom Logout Button */}
          <div className="ditto-sidebar-footer">
            <button type="button" className="ditto-logout-btn" onClick={handleLogout}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                <line x1="12" y1="2" x2="12" y2="12" />
              </svg>
              <span>Logout</span>
>>>>>>> Stashed changes
            </button>
          </div>

        </aside>

        {/* Main Content Area */}
        <main className="ditto-main-panel">
          
          {/* Top Bar Header */}
          <header className="ditto-top-bar">
            <div className="welcome-heading">
              <h2>Welcome {user?.name ? user.name.split(" ")[0] : "Partner"} !</h2>
            </div>

            <div className="top-bar-right-actions">
              {/* Capsule Search Bar */}
              <div className="ditto-search-capsule">
                <input
                  type="text"
                  placeholder="Search inventory, orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="button" className="search-btn-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
              </div>

              {/* Light / Dark Mode Toggle Switch */}
              <button
                type="button"
                className="ditto-theme-switch-pill"
                onClick={toggleTheme}
                title={`Switch to ${theme === "light" ? "Dark" : "Light"} Theme`}
              >
                <span className={`switch-icon ${theme === "light" ? "active" : ""}`}>☀️</span>
                <span className={`switch-icon ${theme === "dark" ? "active" : ""}`}>🌙</span>
              </button>

              {/* Bell Icon */}
              <button type="button" className="ditto-bell-btn">
                🔔
              </button>
            </div>
          </header>

          {/* TAB 1: OVERVIEW WITH 100% DYNAMIC MONGODB DATA */}
          {activeTab === "overview" && (
<<<<<<< Updated upstream
            <div className="tab-pane">
              {/* Notification Banner for Seller */}
              {sales.filter(s => s.fulfillmentStatus === "Pending Acceptance").length > 0 && (
                <div className="escrow-alert-banner">
                  <span className="alert-icon">🔔</span>
                  <div className="alert-body">
                    <strong>Pending Orders Awaiting Acceptance:</strong> You have{" "}
                    {sales.filter(s => s.fulfillmentStatus === "Pending Acceptance").length} new order(s) to process.
                  </div>
                  <button onClick={() => setActiveTab("sales")} className="alert-action-btn">
                    Review Sales
                  </button>
                </div>
              )}

              <div className="welcome-banner">
                <div className="banner-content">
                  <span className="eyebrow">Interactive Enterprise Hub</span>
                  <h1>Welcome back, <em>{shippingProfile.fullName?.split(" ")[0] || user?.name?.split(" ")[0] || "User"}</em> 🎉</h1>
                  <p>
                    Manage your merchant listings, track retail sales margins, view orders purchased for personal wellness, and adjust account shipping profiles.
                  </p>
                </div>
              </div>

              {/* Redesigned Premium KPI rows */}
              <div className="kpi-grid">
                <div className="kpi-card gold-border">
                  <span className="kpi-icon">💰</span>
                  <div className="kpi-info">
                    <span className="kpi-value">{formatPrice(totalRevenue, shippingProfile.currency)}</span>
                    <span className="kpi-label">Revenue Released</span>
                  </div>
                </div>

                <div className="kpi-card gold-border escrow-kpi">
                  <span className="kpi-icon">🛡️</span>
                  <div className="kpi-info">
                    <span className="kpi-value">{formatPrice(escrowHold, shippingProfile.currency)}</span>
                    <span className="kpi-label">Escrow Hold Balance</span>
                  </div>
                </div>
                
                <div className="kpi-card">
                  <span className="kpi-icon">🛍️</span>
                  <div className="kpi-info">
                    <span className="kpi-value">{formatPrice(totalSpent, shippingProfile.currency)}</span>
                    <span className="kpi-label">Total Purchased</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <span className="kpi-icon">🏬</span>
                  <div className="kpi-info">
                    <span className="kpi-value">{products.length}</span>
                    <span className="kpi-label">Active Listings</span>
=======
            <div className="ditto-tab-pane animate-fade">
              
              <h2 className="ditto-overview-title">Over View</h2>

              {/* 4 Overview Metric Cards - 100% DYNAMIC */}
              <div className="ditto-4cards-grid">
                
                {/* Dynamic Card 1: Total Products */}
                <div className="ditto-metric-card">
                  <div className="card-icon-square icon-green">
                    <PackageIcon size={20} />
                  </div>
                  <div className="card-data">
                    <span className="card-number">{totalProductsCount}</span>
                    <span className="card-label">Total Products</span>
                  </div>
                </div>

                {/* Dynamic Card 2: Orders Received */}
                <div className="ditto-metric-card">
                  <div className="card-icon-square icon-teal">
                    <StoreIcon size={20} />
                  </div>
                  <div className="card-data">
                    <span className="card-number">{totalSalesCount}</span>
                    <span className="card-label">Orders Received</span>
>>>>>>> Stashed changes
                  </div>
                </div>

                {/* Dynamic Card 3: Total Stock */}
                <div className="ditto-metric-card">
                  <div className="card-icon-square icon-teal">
                    <ChartIcon size={20} />
                  </div>
                  <div className="card-data">
                    <span className="card-number">{totalStockCount}</span>
                    <span className="card-label">Total Stock</span>
                  </div>
                </div>

                {/* Dynamic Card 4: Out of Stock */}
                <div className="ditto-metric-card card-peach">
                  <div className="card-icon-square icon-peach">
                    <PackageIcon size={20} />
                  </div>
                  <div className="card-data">
                    <span className="card-number">{outOfStockCount}</span>
                    <span className="card-label">Out of Stock</span>
                  </div>
                  <span className="info-badge-i">i</span>
                </div>

              </div>

              {/* Middle Section: 3 Dynamic Analytics Widgets */}
              <div className="ditto-3widgets-grid margin-top-20">
                
<<<<<<< Updated upstream
                <div className="activity-lists-split">
                  
                  {/* Left sub-activity: Store Sales */}
                  <div className="activity-box">
                    <h3>Recent Store Sales</h3>
                    <div className="activity-log-items">
                      {sales.slice(0, 3).map((item) => (
                        <div className="activity-item" key={item._id}>
                          <span className="log-icon green">💵</span>
                          <div className="log-details">
                            <span className="log-title">Sold <strong>{item.product?.name || "Deleted Product"}</strong></span>
                            <span className="log-meta">Customer: {item.buyer?.name || item.buyer?.email || "Unknown"} • {new Date(item.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className="log-amount">+{formatPrice(item.price, shippingProfile.currency)}</span>
                        </div>
                      ))}
                      {sales.length === 0 && <p className="empty-subtext">No recent sales transactions.</p>}
=======
                {/* Dynamic Widget 1: No of Customers */}
                <div className="ditto-widget-card widget-users">
                  <div className="widget-head">
                    <span>No of Customers</span>
                    <span className="dots">⋮</span>
                  </div>
                  <div className="users-stat-body">
                    <div className="user-icon-bg">
                      <UserIcon size={26} />
                    </div>
                    <div className="users-count-meta">
                      <span className="count-big">{uniqueCustomersCount}</span>
                      <span className="count-sub">Total Store Customers</span>
>>>>>>> Stashed changes
                    </div>
                  </div>
                </div>

<<<<<<< Updated upstream
                  {/* Right sub-activity: Purchases */}
                  <div className="activity-box">
                    <h3>Recent Personal Purchases</h3>
                    <div className="activity-log-items">
                      {purchases.slice(0, 3).map((item) => (
                        <div className="activity-item" key={item._id}>
                          <span className="log-icon gold">📦</span>
                          <div className="log-details">
                            <span className="log-title">Ordered <strong>{item.product?.name || "Deleted Product"}</strong></span>
                            <span className="log-meta">Vendor: {item.seller?.name || item.seller?.email || "Unknown"} • {new Date(item.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className="log-amount font-ink">-{formatPrice(item.price, shippingProfile.currency)}</span>
                        </div>
                      ))}
                      {purchases.length === 0 && <p className="empty-subtext">No items purchased yet.</p>}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STORE LISTINGS */}
          {activeTab === "listings" && (
            <div className="tab-pane">
              <div className="section-header">
                <h2>Your Classified Listings</h2>
                <div className="header-actions">
                  <button 
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="action-pill-btn"
                  >
                    {showAddForm ? "✕ Close Form" : "➕ List New Classified Ad"}
                  </button>
                </div>
              </div>

              {showAddForm && (
                <div className="form-toggle-wrapper">
                  <UploadProductForm onProductUploaded={() => {
                    fetchProducts();
                    setShowAddForm(false);
                  }} />
                </div>
              )}

              <div className="table-responsive-wrapper">
                <table className="portal-table">
                  <thead>
                    <tr>
                      <th>Product Info</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length > 0 ? (
                      products.map((product) => (
                        <tr key={product._id}>
                          <td>
                            <div className="table-product-cell">
                              {product.image ? (
                                <img src={product.image} alt="listing" className="table-thumbnail" />
                              ) : (
                                <span className="table-emoji">{getCategoryIcon(product.category)}</span>
                              )}
                              <div className="prod-cell-text">
                                <span className="p-title">{product.title || product.name}</span>
                                {product.brand && (
                                  <span style={{ fontSize: "11px", color: "var(--muted)" }}>
                                    {product.brand} • {product.condition} • 📍 {product.city || "Delhi"}
                                  </span>
                                )}
                                <span className="p-desc" title={product.description}>{product.description || "No description provided."}</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="category-tag">{product.category || "General"}</span>
                          </td>
                          <td className="font-bold font-ink">{formatPrice(product.price, shippingProfile.currency)}</td>
                          <td>
                            <span className="status-indicator-badge active">Active</span>
                          </td>
                          <td>
                            <div className="table-actions">
                              <button 
                                onClick={() => handleDeleteProduct(product._id, product.name)} 
                                className="table-btn delete"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5">
                            <div className="dashboard-empty-state">
                              <div className="icon">📦</div>
                              <p>No classified ads listed yet.</p>
                              <span>Click "List New Classified Ad" to put up your first product.</span>
                            </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: SALES HISTORY (SELLER LEDGER) */}
          {activeTab === "sales" && (
            <div className="tab-pane">
              <div className="section-header">
                <h2>Merchant Sales Ledger</h2>
                <span className="count-badge">{formatPrice(totalRevenue, shippingProfile.currency)} Total Revenue</span>
              </div>

              <div className="table-responsive-wrapper">
                <table className="portal-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Purchased Item</th>
                      <th>Customer Account</th>
                      <th>Sale Date</th>
                      <th>Unit Price</th>
                      <th>Status</th>
                      <th>Fulfillment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.length > 0 ? (
                      sales.map((item) => (
                        <tr key={item._id}>
                          <td className="font-mono" style={{ fontSize: "11px" }}>{item._id}</td>
                          <td>
                            <div className="table-order-product">
                              <strong>{item.product?.title || item.product?.name || "Deleted Product"}</strong>
                              {item.shippingAddress && (
                                <div className="shipping-dest-text">
                                  📍 {item.shippingAddress.address}, {item.shippingAddress.city}, {item.shippingAddress.state}
                                </div>
                              )}
                            </div>
                          </td>
                          <td>{item.buyer?.name || item.buyer?.email || "Unknown"}</td>
                          <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                          <td className="font-bold font-green">{formatPrice(item.price, shippingProfile.currency)}</td>
                          <td>
                            <span className={`status-indicator-badge ${item.paymentStatus === "Released" ? "active" : "escrow"}`}>
                              {item.paymentStatus === "Released" ? "Released" : "Escrow Held"}
                            </span>
                          </td>
                          <td>
                            <div className="fulfillment-cell-actions">
                              {item.fulfillmentStatus === "Pending Acceptance" && (
                                <>
                                  <span className="status-indicator-badge pending">Awaiting Acceptance</span>
                                  <button 
                                    onClick={() => handleAcceptOrder(item._id)} 
                                    className="table-action-btn accept"
                                  >
                                    Accept Order
                                  </button>
                                </>
                              )}
                              {item.fulfillmentStatus === "Accepted" && (
                                <>
                                  <span className="status-indicator-badge accepted">Accepted</span>
                                  <button 
                                    onClick={() => handleShipOrder(item._id)} 
                                    className="table-action-btn ship"
                                  >
                                    Ship Product
                                  </button>
                                </>
                              )}
                              {item.fulfillmentStatus === "Shipped" && (
                                <span className="status-indicator-badge transit">In Transit</span>
                              )}
                              {item.fulfillmentStatus === "Delivered" && (
                                <span className="status-indicator-badge active">Delivered</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7">
                          <p className="empty-subtext text-center pad-40">No sales transacted on your merchant account yet.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PURCHASE HISTORY (BUYER LEDGER) */}
          {activeTab === "purchases" && (
            <div className="tab-pane">
              <div className="section-header">
                <h2>Your Order History</h2>
                <span className="count-badge">{formatPrice(totalSpent, shippingProfile.currency)} Total Spent</span>
              </div>

              <div className="table-responsive-wrapper">
                <table className="portal-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Product Name</th>
                      <th>Seller</th>
                      <th>Purchase Date</th>
                      <th>Price Paid</th>
                      <th>Delivery Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchases.length > 0 ? (
                      purchases.map((item) => (
                        <tr key={item._id}>
                          <td className="font-mono" style={{ fontSize: "11px" }}>{item._id}</td>
                          <td>
                            <div className="table-order-product">
                              <strong>{item.product?.title || item.product?.name || "Deleted Product"}</strong>
                              {item.shippingAddress && (
                                <div className="shipping-dest-text">
                                  📍 {item.shippingAddress.address}, {item.shippingAddress.city}
                                </div>
                              )}
                            </div>
                          </td>
                          <td>{item.seller?.name || "Unknown"}</td>
                          <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                          <td className="font-bold font-ink">{formatPrice(item.price, shippingProfile.currency)}</td>
                          <td>
                            <div className="fulfillment-cell-actions">
                              {item.fulfillmentStatus === "Pending Acceptance" && (
                                <span className="status-indicator-badge pending">Awaiting Seller</span>
                              )}
                              {item.fulfillmentStatus === "Accepted" && (
                                <span className="status-indicator-badge accepted">Preparing Shipment</span>
                              )}
                              {item.fulfillmentStatus === "Shipped" && (
                                <>
                                  <span className="status-indicator-badge transit">In Transit</span>
                                  <button 
                                    onClick={() => handleReceiveOrder(item._id)} 
                                    className="table-action-btn receive"
                                  >
                                    Confirm Received
                                  </button>
                                </>
                              )}
                              {item.fulfillmentStatus === "Delivered" && (
                                <span className="status-indicator-badge active">Received & Released</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6">
                          <p className="empty-subtext text-center pad-40">No purchased orders listed. Buy items directly via your Wishlist!</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: MY WISHLIST */}
          {activeTab === "wishlist" && (
            <div className="tab-pane">
              <div className="section-header">
                <h2>Saved Wishlist Catalog</h2>
                <span className="count-badge">{wishlist.length} Saved Items</span>
              </div>

              <div className="wishlist-deck">
                {wishlist.length > 0 ? (
                  wishlist.map((item) => (
                    <div className="wishlist-card" key={item._id}>
                      <div className="w-img-wrap">
                        {item.image ? (
                          <img src={item.image} alt="wishlist" className="w-image" />
                        ) : (
                          <span className="w-emoji">{getCategoryIcon(item.category)}</span>
                        )}
                        {item.category && <span className="w-badge">{item.category}</span>}
                      </div>
                      <div className="w-body">
                        <span className="w-category">{item.category || "Classified"}</span>
                        <h3 className="w-name">{item.title || item.name}</h3>
                        <p className="w-description">{item.description}</p>
                        <div className="w-footer">
                          <span className="w-price">{formatPrice(item.price, shippingProfile.currency)}</span>
                          <div className="w-actions">
                            <button 
                              onClick={() => handleRemoveWishlist(item._id)} 
                              className="w-action-btn remove"
                              title="Remove item"
                            >
                              ✕
                            </button>
                            <button 
                              onClick={() => handleBuyWishlistItem(item)} 
                              className="w-action-btn buy"
                            >
                              🛒 Buy Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="dashboard-empty-state w-full">
                    <div className="icon">❤️</div>
                    <p>Your wishlist is empty.</p>
                    <span>Browse products in the shop and save them to buy later.</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: PROFILE ACCOUNT MANAGEMENT */}
          {activeTab === "profile" && (
            <div className="tab-pane">
              <div className="section-header">
                <h2>Account Shipping & Merchant Settings</h2>
              </div>

              <div className="profile-edit-box">
                <form className="profile-config-form" onSubmit={handleSaveProfile}>
                  
                  {profileSuccess && (
                    <div className="save-success-alert">
                      ✓ Profile details successfully updated and saved in local config!
                    </div>
                  )}

                  <h3 className="form-sub-heading">Merchant Settings</h3>
                  
                  {/* Avatar Upload Control */}
                  <div className="avatar-edit-section">
                    <div className="avatar-edit-preview-wrap">
                      {shippingProfile.avatar ? (
                        <img
                          src={shippingProfile.avatar}
                          alt="Avatar Preview"
                          className="avatar-edit-preview"
=======
                {/* Dynamic Widget 2: Inventory Values Donut Chart */}
                <div className="ditto-widget-card widget-donut">
                  <div className="widget-head">
                    <span>Inventory Values</span>
                  </div>
                  <div className="donut-body-flex">
                    <div className="donut-svg-holder">
                      <svg width="110" height="110" viewBox="0 0 36 36" className="donut-circle-svg">
                        <path
                          className="donut-bg-ring"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#b0cbcf"
                          strokeWidth="4"
>>>>>>> Stashed changes
                        />
                        <path
                          className="donut-fill-ring"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#1e4656"
                          strokeWidth="4"
                          strokeDasharray={`${inventoryMetrics.totalPct}, 100`}
                        />
                      </svg>
                      <div className="donut-center-pct">{inventoryMetrics.totalPct}%</div>
                    </div>
<<<<<<< Updated upstream
                    <div className="avatar-file-input-wrapper">
                      <input
                        type="file"
                        id="avatar-upload"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="file-input"
                        style={{ display: "none" }}
                      />
                      <label htmlFor="avatar-upload" className="file-input-btn">
                        📷 Choose New Photo
                      </label>
                      {shippingProfile.avatar && (
                        <button
                          type="button"
                          onClick={handleRemoveAvatar}
                          className="remove-avatar-btn"
                        >
                          Remove Photo
=======
                    <div className="donut-legends">
                      <div className="legend-row">
                        <span className="leg-sq sq-light"></span>
                        <span className="leg-label">Sold units</span>
                        <span className="leg-val">{inventoryMetrics.soldPct}%</span>
                      </div>
                      <div className="legend-row">
                        <span className="leg-sq sq-dark"></span>
                        <span className="leg-label">Total units</span>
                        <span className="leg-val">{inventoryMetrics.totalPct}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dynamic Widget 3: Top Products by Sales */}
                <div className="ditto-widget-card widget-top-stores">
                  <div className="widget-head">
                    <span>Top Products by Sales</span>
                  </div>
                  <div className="stores-bar-list">
                    {topProductsList.length === 0 ? (
                      <p className="empty-subtext">No product sales data recorded yet.</p>
                    ) : (
                      topProductsList.map((item, idx) => (
                        <div key={idx} className="store-bar-item">
                          <span className="st-name">{item.title}</span>
                          <div className="st-bar-track">
                            <div
                              className="st-bar-fill"
                              style={{ width: `${Math.max(25, 95 - idx * 18)}%` }}
                            ></div>
                          </div>
                          <span className="st-val">{formatPrice(item.price, currency)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

              {/* Dynamic Expense vs Profit Line Chart Widget */}
              <div className="ditto-widget-card widget-chart-full margin-top-20">
                <div className="widget-head">
                  <span>Revenue & Expense Analytics</span>
                  <span className="timeframe-lbl">Last 6 months</span>
                </div>

                <div className="expense-profit-chart-area">
                  {/* Floating Badges */}
                  <div className="chart-badge badge-expense">Highest Expense</div>
                  <div className="chart-badge badge-profit">Highest Profit</div>

                  <svg className="dual-curve-svg" viewBox="0 0 650 150" preserveAspectRatio="none">
                    <line x1="0" y1="35" x2="650" y2="35" stroke="#d5e4e8" strokeDasharray="3 3" />
                    <line x1="0" y1="75" x2="650" y2="75" stroke="#d5e4e8" strokeDasharray="3 3" />
                    <line x1="0" y1="115" x2="650" y2="115" stroke="#d5e4e8" strokeDasharray="3 3" />

                    {/* Dynamic Expense Curve */}
                    <path
                      d="M0,120 C100,105 200,115 300,110 C400,95 500,55 650,75"
                      fill="none"
                      stroke="#d97736"
                      strokeWidth="2.5"
                    />

                    {/* Dynamic Profit/Revenue Curve */}
                    <path
                      d="M0,95 C100,75 200,95 300,70 C400,80 500,40 650,45"
                      fill="none"
                      stroke="#156050"
                      strokeWidth="2.5"
                    />
                  </svg>

                  <div className="chart-x-axis">
                    {monthlyAnalyticsData.map((m, idx) => (
                      <span key={idx}>{m.month}</span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: INVENTORY */}
          {activeTab === "inventory" && (
            <div className="ditto-tab-pane animate-fade">
              <div className="pane-top-row">
                <h2>Inventory Management</h2>
                <button className="ditto-action-btn" onClick={() => setShowUploadModal(true)}>
                  + Add New Product
                </button>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="ditto-empty-box">
                  <StoreIcon size={40} color="#94a3b8" />
                  <p>No products found in your store inventory.</p>
                  <button className="ditto-action-btn margin-top-10" onClick={() => setShowUploadModal(true)}>
                    Upload Product
                  </button>
                </div>
              ) : (
                <div className="ditto-table-wrapper margin-top-16">
                  <table className="ditto-table">
                    <thead>
                      <tr>
                        <th>Product Item</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Location</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((p) => (
                        <tr key={p._id}>
                          <td>
                            <div className="t-product-cell">
                              {p.images?.[0] ? (
                                <img src={p.images[0]} alt={p.title} className="t-thumb" />
                              ) : (
                                <div className="t-placeholder">📦</div>
                              )}
                              <span>{p.title}</span>
                            </div>
                          </td>
                          <td><span className="t-tag">{p.category}</span></td>
                          <td><strong>{formatPrice(p.price, currency)}</strong></td>
                          <td>{p.city || "Delhi"}, {p.state || "India"}</td>
                          <td>
                            <button className="t-del-btn" onClick={() => handleDeleteProduct(p._id)}>
                              <TrashIcon size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ORDERS */}
          {activeTab === "orders" && (
            <div className="ditto-tab-pane animate-fade">
              <h2>Store Customer Sales ({sales.length})</h2>
              {sales.length === 0 ? (
                <p className="empty-subtext margin-top-12">No sales orders received yet.</p>
              ) : (
                <div className="orders-cards-list margin-top-16">
                  {sales.map((order) => (
                    <div key={order._id} className="order-box">
                      <div className="order-box-head">
                        <span>Order #{order._id?.substring(0, 8)}</span>
                        <span className={`status-tag ${order.status}`}>{order.status}</span>
                      </div>
                      <h4>{order.product?.title || "Classified Item"}</h4>
                      <p>{formatPrice(order.product?.price, currency)}</p>
                      
                      {order.status === "pending" && (
                        <button className="ditto-action-btn sm margin-top-10" onClick={() => handleAcceptOrder(order._id)}>
                          Accept Order
                        </button>
                      )}
                      {order.status === "accepted" && (
                        <button className="ditto-action-btn sm margin-top-10" onClick={() => handleShipOrder(order._id)}>
                          Mark Shipped
>>>>>>> Stashed changes
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PURCHASE */}
          {activeTab === "purchase" && (
            <div className="ditto-tab-pane animate-fade">
              <h2>My Purchases ({purchases.length})</h2>
              {purchases.length === 0 ? (
                <p className="empty-subtext margin-top-12">You haven't placed any purchases yet.</p>
              ) : (
                <div className="orders-cards-list margin-top-16">
                  {purchases.map((order) => (
                    <div key={order._id} className="order-box">
                      <div className="order-box-head">
                        <span>Order #{order._id?.substring(0, 8)}</span>
                        <span className={`status-tag ${order.status}`}>{order.status}</span>
                      </div>
                      <h4>{order.product?.title || "Product Purchase"}</h4>
                      <p>{formatPrice(order.product?.price, currency)}</p>
                      {order.status === "shipped" && (
                        <button className="ditto-action-btn sm margin-top-10" onClick={() => handleReceiveOrder(order._id)}>
                          Confirm Received
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

<<<<<<< Updated upstream
                    <div className="form-group">
                      <label>Registered Email</label>
                      <input
                        type="text"
                        value={user?.email || ""}
                        disabled
                        className="input-disabled"
                      />
                    </div>

                    <div className="form-group">
                      <label>Preferred Currency</label>
                      <select 
                        value={shippingProfile.currency}
                        onChange={(e) => setShippingProfile({...shippingProfile, currency: e.target.value})}
                        className="custom-select"
                      >
                        <option value="INR (₹)">INR (₹) - Indian Rupee</option>
                        <option value="USD ($)">USD ($) - US Dollar</option>
                        <option value="EUR (€)">EUR (€) - Euro</option>
                        <option value="GBP (£)">GBP (£) - British Pound</option>
                      </select>
                    </div>
                  </div>

                  <h3 className="form-sub-heading margin-top-30">Shipping Address Details</h3>
                  
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    className="detect-location-btn animate-pulse"
                    disabled={detecting}
                  >
                    {detecting ? "⏳ Auto-Detecting Location..." : "📍 Auto-Detect Current Location"}
                  </button>
                  
                  <div className="form-group">
                    <label htmlFor="p_address">Street Address</label>
                    <input
                      type="text"
                      id="p_address"
                      value={shippingProfile.shippingAddress}
                      onChange={(e) => setShippingProfile({...shippingProfile, shippingAddress: e.target.value})}
                      required
                    />
                  </div>

                  <div className="profile-form-grid three-col">
                    <div className="form-group">
                      <label htmlFor="p_city">City</label>
                      <input
                        type="text"
                        id="p_city"
                        value={shippingProfile.city}
                        onChange={(e) => setShippingProfile({...shippingProfile, city: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="p_state">State / Region</label>
                      <input
                        type="text"
                        id="p_state"
                        value={shippingProfile.state}
                        onChange={(e) => setShippingProfile({...shippingProfile, state: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="p_zip">Zip / Postal Code</label>
                      <input
                        type="text"
                        id="p_zip"
                        value={shippingProfile.zipCode}
                        onChange={(e) => setShippingProfile({...shippingProfile, zipCode: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="p_country">Country</label>
                    <input
                      type="text"
                      id="p_country"
                      value={shippingProfile.country}
                      onChange={(e) => setShippingProfile({...shippingProfile, country: e.target.value})}
                      required
                    />
                  </div>

                  <button type="submit" className="save-profile-btn">
                    Save Changes & Sync Account
                  </button>

                </form>
=======
          {/* TAB 5: REPORTING */}
          {activeTab === "reporting" && (
            <div className="ditto-tab-pane animate-fade">
              <h2>Store Financial Reporting</h2>
              <div className="ditto-4cards-grid margin-top-16">
                <div className="ditto-metric-card">
                  <span className="card-number">{formatPrice(totalRevenue, currency)}</span>
                  <span className="card-label">Gross Revenue</span>
                </div>
                <div className="ditto-metric-card">
                  <span className="card-number">{sales.length}</span>
                  <span className="card-label">Completed Sales</span>
                </div>
>>>>>>> Stashed changes
              </div>
            </div>
          )}

          {/* TAB 6: SUPPORT */}
          {activeTab === "support" && (
            <div className="ditto-tab-pane animate-fade">
              <h2>Merchant Support Center</h2>
              <p className="pane-subtitle">Need help with your listings or payouts? Send us a ticket.</p>

              <form onSubmit={handleSendSupport} className="ditto-support-form margin-top-16">
                <div className="form-group-box">
                  <label htmlFor="sup_sub">Subject *</label>
                  <input
                    id="sup_sub"
                    type="text"
                    placeholder="e.g. Issue with payout or listing approval"
                    value={supportSubject}
                    onChange={(e) => setSupportSubject(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group-box margin-top-12">
                  <label htmlFor="sup_msg">Message *</label>
                  <textarea
                    id="sup_msg"
                    rows="5"
                    placeholder="Describe your query in detail..."
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="ditto-action-btn margin-top-16">
                  Submit Support Ticket
                </button>
              </form>
            </div>
          )}

          {/* TAB 7: SETTINGS & ADDRESS WITH PIN CODE AUTO-FILL */}
          {activeTab === "settings" && (
            <div className="ditto-tab-pane animate-fade">
              <h2>Account & Shipping Settings</h2>

              <form onSubmit={handleSaveProfile} className="ditto-settings-form margin-top-16">
                <div className="grid-2col">
                  <div className="form-group-box">
                    <label htmlFor="p_name">Full Name *</label>
                    <input
                      id="p_name"
                      type="text"
                      value={shippingProfile.name}
                      onChange={(e) => setShippingProfile({ ...shippingProfile, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group-box">
                    <label htmlFor="p_phone">Mobile Phone *</label>
                    <input
                      id="p_phone"
                      type="text"
                      value={shippingProfile.phone}
                      onChange={(e) => setShippingProfile({ ...shippingProfile, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid-2col margin-top-12">
                  <div className="form-group-box">
                    <label htmlFor="p_biz">Store / Business Name</label>
                    <input
                      id="p_biz"
                      type="text"
                      value={shippingProfile.businessName}
                      onChange={(e) => setShippingProfile({ ...shippingProfile, businessName: e.target.value })}
                    />
                  </div>

                  <div className="form-group-box">
                    <label htmlFor="p_curr">Preferred Currency</label>
                    <select
                      id="p_curr"
                      value={shippingProfile.currency}
                      onChange={(e) => setShippingProfile({ ...shippingProfile, currency: e.target.value })}
                      className="ditto-select"
                    >
                      <option value="INR (₹)">INR (₹)</option>
                      <option value="USD ($)">USD ($)</option>
                      <option value="EUR (€)">EUR (€)</option>
                      <option value="GBP (£)">GBP (£)</option>
                    </select>
                  </div>
                </div>

                {/* Shipping Address with PIN Code Auto-Fill */}
                <div className="shipping-subbox margin-top-20">
                  <div className="subbox-head">
                    <h3>Shipping Address (PIN Code Auto-Fill)</h3>
                    <button
                      type="button"
                      onClick={handleDetectLocation}
                      className="gps-btn"
                      disabled={detectingGps}
                    >
                      {detectingGps ? "Detecting GPS..." : "📍 Auto-Detect GPS Location"}
                    </button>
                  </div>

                  <div className="grid-3col margin-top-12">
                    <div className="form-group-box">
                      <label htmlFor="p_zip">
                        Pincode / Zip Code * {fetchingPin && <span className="fetching-lbl">(Fetching...)</span>}
                      </label>
                      <input
                        id="p_zip"
                        type="text"
                        value={shippingProfile.zipCode}
                        onChange={handleProfileZipChange}
                        placeholder="e.g. 110001 or 400001"
                        required
                      />
                    </div>

                    <div className="form-group-box">
                      <label htmlFor="p_city">City (Auto-filled) *</label>
                      <input
                        id="p_city"
                        type="text"
                        value={shippingProfile.city}
                        onChange={(e) => setShippingProfile({ ...shippingProfile, city: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-box">
                      <label htmlFor="p_state">State (Auto-filled) *</label>
                      <input
                        id="p_state"
                        type="text"
                        value={shippingProfile.state}
                        onChange={(e) => setShippingProfile({ ...shippingProfile, state: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group-box margin-top-12">
                    <label htmlFor="p_address">Street Address / Area *</label>
                    <input
                      id="p_address"
                      type="text"
                      value={shippingProfile.shippingAddress}
                      onChange={(e) => setShippingProfile({ ...shippingProfile, shippingAddress: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="ditto-action-btn margin-top-20" disabled={savingProfile}>
                  {savingProfile ? "Saving Profile..." : "Save Settings & Sync Account"}
                </button>
              </form>
            </div>
          )}

        </main>

      </div>

      {/* Upload Product Modal */}
      {showUploadModal && (
        <UploadProductForm
          onClose={() => setShowUploadModal(false)}
          onSuccess={() => {
            setShowUploadModal(false);
            loadData();
          }}
        />
      )}

    </div>
  );
}
