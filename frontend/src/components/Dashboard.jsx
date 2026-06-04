import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  getDashboard,
  logoutUser,
  getUserPrivateProducts,
  getUserPurchases,
  getUserSales,
  getWishlist,
  removeFromWishlist,
  updateUserProfile,
  deleteProduct,
  acceptOrder,
  shipOrder,
  receiveOrder,
} from "../APIS/authApi";
import { formatPrice } from "../utils/format";
import "./Dashboard.css";
import UploadProductForm from "./UploadProduct";
import {
  ChartIcon,
  StoreIcon,
  MoneyIcon,
  PackageIcon,
  HeartIcon,
  GearIcon,
  LogoutIcon,
  BellIcon,
  ShieldIcon,
  MapPinIcon,
  TrashIcon,
  PlusIcon,
  CameraIcon,
  HourglassIcon,
  AlertTriangleIcon,
  getCategorySvg
} from "./SvgIcons";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user: globalUser, loading: globalLoading, updateUser: updateGlobalUser } = useAuth();
  const { addToast } = useToast();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Safeguard: Redirect to login if user is logged out
  useEffect(() => {
    if (!globalLoading && !globalUser) {
      navigate("/login");
    }
  }, [globalUser, globalLoading, navigate]);
  const [error, setError] = useState("");
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  // State for sub-modules backed by database APIs
  const [purchases, setPurchases] = useState([]);
  const [sales, setSales] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [shippingProfile, setShippingProfile] = useState({
    fullName: "",
    businessName: "",
    shippingAddress: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    currency: "",
    avatar: "",
  });

  // UI state
  const [showAddForm, setShowAddForm] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [detecting, setDetecting] = useState(false);

  useEffect(() => {
    if (location.state?.openSellForm) {
      setActiveTab("listings");
      setShowAddForm(true);
      // Clear history state to prevent reopening on reload
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  const fetchPurchases = async () => {
    try {
      const response = await getUserPurchases();
      setPurchases(response.purchases || []);
    } catch (err) {
      console.error("Error fetching purchases:", err);
    }
  };

  const fetchSales = async () => {
    try {
      const response = await getUserSales();
      setSales(response.sales || []);
    } catch (err) {
      console.error("Error fetching sales:", err);
    }
  };

  const fetchWishlist = async () => {
    try {
      const response = await getWishlist();
      setWishlist(response.products || []);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await getUserPrivateProducts();
      setProducts(response.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch dashboard user info and all sub-modules
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboard();
        setUser(response.user);

        // Initialize profile details from database user object
        setShippingProfile({
          fullName: response.user?.name || "",
          businessName: response.user?.businessName || "",
          shippingAddress: response.user?.shippingAddress || "",
          city: response.user?.city || "",
          state: response.user?.state || "",
          zipCode: response.user?.zipCode || "",
          country: response.user?.country || "",
          currency: response.user?.currency || "",
          avatar: response.user?.avatar || "",
        });

      } catch (err) {
        console.error("Auth failed:", err);
        setError("Session expired. Please login again.");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
    fetchPurchases();
    fetchSales();
    fetchWishlist();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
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
      addToast("Order accepted successfully! You can now start shipping the product.", "success");
      await fetchSales();
    } catch (err) {
      console.error("Error accepting order:", err);
      addToast("Failed to accept order. Please try again.", "error");
    }
  };

  // Ship Order (Seller)
  const handleShipOrder = async (orderId) => {
    try {
      await shipOrder(orderId);
      addToast("Order marked as shipped! The buyer has been notified.", "success");
      await fetchSales();
    } catch (err) {
      console.error("Error shipping order:", err);
      addToast("Failed to ship order. Please try again.", "error");
    }
  };

  // Confirm Order Received (Buyer)
  const handleReceiveOrder = async (orderId) => {
    try {
      await receiveOrder(orderId);
      addToast("Delivery confirmed! Payment has been released from secure escrow to the seller.", "success");
      await Promise.all([fetchPurchases(), fetchSales()]);
    } catch (err) {
      console.error("Error confirming delivery:", err);
      addToast("Failed to confirm delivery. Please try again.", "error");
    }
  };

  // Remove item from wishlist
  const handleRemoveWishlist = async (id) => {
    try {
      await removeFromWishlist(id);
      setWishlist((prev) => prev.filter((w) => w._id !== id));
      addToast("Removed item from wishlist.", "success");
    } catch (error) {
      console.error("Error removing wishlist item:", error);
      addToast("Failed to remove item from wishlist.", "error");
    }
  };

  // Delete a listing
  const handleDeleteProduct = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to remove the listing: "${productName}"?`)) {
      try {
        await deleteProduct(productId);
        setProducts((prev) => prev.filter((p) => p._id !== productId));
        addToast("Listing deleted successfully.", "success");
      } catch (error) {
        console.error("Error deleting product:", error);
        addToast("Failed to delete listing.", "error");
      }
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      addToast("Please select an image file.", "error");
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
          addToast("Avatar updated successfully.", "success");
        }
      } catch (err) {
        console.error("Error auto-saving avatar:", err);
        addToast("Failed to save avatar.", "error");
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
        addToast("Avatar removed successfully.", "success");
      }
    } catch (err) {
      console.error("Error removing avatar:", err);
      addToast("Failed to remove avatar.", "error");
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      addToast("Geolocation is not supported by your browser.", "error");
      return;
    }

    setDetecting(true);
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
            
            // Build street address
            const street = [
              addr.road || "",
              addr.suburb || "",
              addr.neighbourhood || ""
            ].filter(Boolean).join(", ") || "Detected Street Address";

            // Extract city
            const cityVal = addr.city || addr.town || addr.village || addr.municipality || "";
            // Extract state
            const stateVal = addr.state || addr.state_district || "";
            // Extract postcode
            const zipVal = addr.postcode || "";
            // Extract country
            const countryVal = addr.country || "";

            setShippingProfile((prev) => ({
              ...prev,
              shippingAddress: street,
              city: cityVal,
              state: stateVal,
              zipCode: zipVal,
              country: countryVal,
            }));
          } else {
            addToast("Unable to retrieve address from coordinates.", "error");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          addToast("Failed to retrieve location address details.", "error");
        } finally {
          setDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        addToast("Location access denied or unavailable.", "error");
        setDetecting(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Save shipping and profile edits to backend
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await updateUserProfile(shippingProfile);
      setUser(response.user);
      updateGlobalUser(response.user);
      setProfileSuccess(true);
      addToast("Profile settings updated successfully.", "success");
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      addToast("Failed to update profile settings.", "error");
    }
  };

  // Calculations for KPI numbers
  const totalRevenue = sales.filter(s => s.paymentStatus === "Released").reduce((sum, s) => sum + Number(s.price), 0);
  const escrowHold = sales.filter(s => s.paymentStatus === "COD - Unpaid").reduce((sum, s) => sum + Number(s.price), 0);
  const totalSpent = purchases.reduce((sum, p) => sum + Number(p.price), 0);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading your portal...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <p className="error-message">{error}</p>
          <p className="error-sub">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() || "U";

  return (
    <div className="dashboard-container">
      <div className="dashboard-layout">
        
        {/* Left Column: Sidebar Navigator */}
        <aside className="dashboard-sidebar">
          <div className="profile-card">
            <div className="profile-avatar-wrap">
              {user?.avatar ? (
                <img src={user.avatar} alt="avatar" className="profile-avatar-img" />
              ) : (
                <div className="profile-avatar">{initials}</div>
              )}
            </div>
            
            <h2 className="profile-name">{shippingProfile.fullName || user?.name || "Client Portal"}</h2>
            <p className="profile-role">{shippingProfile.businessName || "Registered Merchant"}</p>
            
            {/* Tabbed Menu options */}
            <nav className="sidebar-nav">
              <button
                className={`nav-item ${activeTab === "overview" ? "active" : ""}`}
                onClick={() => setActiveTab("overview")}
              >
                <span className="nav-icon"><ChartIcon size={18} /></span>
                <span>Overview</span>
              </button>
              <button
                className={`nav-item ${activeTab === "listings" ? "active" : ""}`}
                onClick={() => {
                  setActiveTab("listings");
                  setShowAddForm(false);
                }}
              >
                <span className="nav-icon"><StoreIcon size={18} /></span>
                <span>My Listings</span>
              </button>
              <button
                className={`nav-item ${activeTab === "sales" ? "active" : ""}`}
                onClick={() => setActiveTab("sales")}
              >
                <span className="nav-icon"><MoneyIcon size={18} /></span>
                <span>Sales Ledger</span>
              </button>
              <button
                className={`nav-item ${activeTab === "purchases" ? "active" : ""}`}
                onClick={() => setActiveTab("purchases")}
              >
                <span className="nav-icon"><PackageIcon size={18} /></span>
                <span>Purchase History</span>
              </button>
              <button
                className={`nav-item ${activeTab === "wishlist" ? "active" : ""}`}
                onClick={() => setActiveTab("wishlist")}
              >
                <span className="nav-icon"><HeartIcon size={18} /></span>
                <span>My Wishlist</span>
                {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
              </button>
              <button
                className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
                onClick={() => setActiveTab("profile")}
              >
                <span className="nav-icon"><GearIcon size={18} /></span>
                <span>Account Profile</span>
              </button>
            </nav>

            <button onClick={handleLogout} className="logout-btn">
              <LogoutIcon size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Right Column: Dynamic Workspace tabs */}
        <main className="dashboard-main">
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === "overview" && (
            <div className="tab-pane">
              {/* Notification Banner for Seller */}
              {sales.filter(s => s.fulfillmentStatus === "Pending Acceptance").length > 0 && (
                <div className="escrow-alert-banner">
                  <BellIcon size={18} className="alert-icon-svg" />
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
                  <h1>Welcome back, <em>{shippingProfile.fullName?.split(" ")[0] || user?.name?.split(" ")[0] || "User"}</em></h1>
                  <p>
                    Manage your merchant listings, track retail sales margins, view orders purchased for personal wellness, and adjust account shipping profiles.
                  </p>
                </div>
              </div>

              {/* Redesigned Premium KPI rows */}
              <div className="kpi-grid">
                <div className="kpi-card gold-border">
                  <div className="kpi-header-row">
                    <span className="kpi-icon"><MoneyIcon size={24} color="var(--accent)" /></span>
                    <div className="kpi-info">
                      <span className="kpi-value">{formatPrice(totalRevenue, shippingProfile.currency)}</span>
                      <span className="kpi-label">Revenue Released</span>
                    </div>
                  </div>
                  <div className="kpi-sparkline">
                    <svg viewBox="0 0 100 20" className="sparkline-svg">
                      <path d="M0,15 Q15,5 30,12 T60,5 T90,15" fill="none" stroke="var(--accent)" strokeWidth="2" />
                    </svg>
                  </div>
                </div>

                <div className="kpi-card gold-border escrow-kpi">
                  <div className="kpi-header-row">
                    <span className="kpi-icon"><ShieldIcon size={24} color="var(--accent)" /></span>
                    <div className="kpi-info">
                      <span className="kpi-value">{formatPrice(escrowHold, shippingProfile.currency)}</span>
                      <span className="kpi-label">Escrow Hold Balance</span>
                    </div>
                  </div>
                  <div className="kpi-sparkline">
                    <svg viewBox="0 0 100 20" className="sparkline-svg">
                      <path d="M0,10 Q20,18 40,8 T80,12 T100,5" fill="none" stroke="var(--accent)" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
                
                <div className="kpi-card">
                  <div className="kpi-header-row">
                    <span className="kpi-icon"><PackageIcon size={24} color="var(--muted)" /></span>
                    <div className="kpi-info">
                      <span className="kpi-value">{formatPrice(totalSpent, shippingProfile.currency)}</span>
                      <span className="kpi-label">Total Purchased</span>
                    </div>
                  </div>
                  <div className="kpi-sparkline">
                    <svg viewBox="0 0 100 20" className="sparkline-svg">
                      <path d="M0,18 Q30,8 60,15 T100,10" fill="none" stroke="var(--muted)" strokeWidth="2" />
                    </svg>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-header-row">
                    <span className="kpi-icon"><StoreIcon size={24} color="var(--muted)" /></span>
                    <div className="kpi-info">
                      <span className="kpi-value">{products.length}</span>
                      <span className="kpi-label">Active Listings</span>
                    </div>
                  </div>
                  <div className="kpi-sparkline">
                    <svg viewBox="0 0 100 20" className="sparkline-svg">
                      <path d="M0,15 Q25,10 50,15 T75,5 T100,12" fill="none" stroke="var(--muted)" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Split Activity ledger */}
              <div className="recent-activity-section">
                <div className="section-header">
                  <h2>Recent Business Activity</h2>
                </div>
                
                <div className="activity-lists-split">
                  
                  {/* Left sub-activity: Store Sales */}
                  <div className="activity-box">
                    <h3>Recent Store Sales</h3>
                    <div className="activity-log-items">
                      {sales.slice(0, 3).map((item) => (
                        <div className="activity-item" key={item._id}>
                          <span className="log-icon green">
                            <MoneyIcon size={16} color="#2b7a44" />
                          </span>
                          <div className="log-details">
                            <span className="log-title">Sold <strong>{item.product?.title || item.product?.name || "Deleted Product"}</strong></span>
                            <span className="log-meta">Customer: {item.buyer?.name || item.buyer?.email || "Unknown"} • {new Date(item.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className="log-amount">+{formatPrice(item.price, shippingProfile.currency)}</span>
                        </div>
                      ))}
                      {sales.length === 0 && <p className="empty-subtext">No recent sales transactions.</p>}
                    </div>
                  </div>

                  {/* Right sub-activity: Purchases */}
                  <div className="activity-box">
                    <h3>Recent Personal Purchases</h3>
                    <div className="activity-log-items">
                      {purchases.slice(0, 3).map((item) => (
                        <div className="activity-item" key={item._id}>
                          <span className="log-icon gold">
                            <PackageIcon size={16} color="var(--accent-dark)" />
                          </span>
                          <div className="log-details">
                            <span className="log-title">Ordered <strong>{item.product?.title || item.product?.name || "Deleted Product"}</strong></span>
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
                    {showAddForm ? "✕ Close Form" : "List New Classified Ad"}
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
                                <span className="table-icon-wrap">{getCategorySvg(product.category, 20)}</span>
                              )}
                              <div className="prod-cell-text">
                                <span className="p-title">{product.title || product.name}</span>
                                {product.brand && (
                                  <span style={{ fontSize: "11px", color: "var(--muted)" }}>
                                    {product.brand} • {product.condition} • {product.city || "Delhi"}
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
                                onClick={() => handleDeleteProduct(product._id, product.title || product.name)} 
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
                              <div className="empty-state-svg-wrap">
                                <PackageIcon size={48} className="empty-state-svg" />
                              </div>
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
                                  {item.shippingAddress.address}, {item.shippingAddress.city}, {item.shippingAddress.state}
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
                                  {item.shippingAddress.address}, {item.shippingAddress.city}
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
                          <span className="table-icon-wrap">{getCategorySvg(item.category, 36)}</span>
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
                              Buy Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="dashboard-empty-state w-full">
                    <div className="empty-state-svg-wrap">
                      <HeartIcon size={48} className="empty-state-svg" />
                    </div>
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
                        />
                      ) : (
                        <div className="avatar-edit-placeholder">{initials}</div>
                      )}
                    </div>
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
                        <CameraIcon size={16} style={{ marginRight: "6px" }} /> Choose New Photo
                      </label>
                      {shippingProfile.avatar && (
                        <button
                          type="button"
                          onClick={handleRemoveAvatar}
                          className="remove-avatar-btn"
                        >
                          Remove Photo
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="profile-form-grid">
                    <div className="form-group">
                      <label htmlFor="p_fullName">Contact Name</label>
                      <input
                        type="text"
                        id="p_fullName"
                        value={shippingProfile.fullName}
                        onChange={(e) => setShippingProfile({...shippingProfile, fullName: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="p_bizName">Store / Business Name</label>
                      <input
                        type="text"
                        id="p_bizName"
                        value={shippingProfile.businessName}
                        onChange={(e) => setShippingProfile({...shippingProfile, businessName: e.target.value})}
                        required
                      />
                    </div>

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
                    {detecting ? (
                      <>
                        <HourglassIcon size={16} className="spin-icon" style={{ marginRight: "6px" }} /> Auto-Detecting Location...
                      </>
                    ) : (
                      <>
                        <MapPinIcon size={16} style={{ marginRight: "6px" }} /> Auto-Detect Current Location
                      </>
                    )}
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
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}

export default Dashboard;
