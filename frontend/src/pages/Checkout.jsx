import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductDetail, purchaseProduct, removeFromWishlist, getWishlist } from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/format";
import { fetchAddressByPincode } from "../utils/pincodeLookup";
import "./Checkout.css";
<<<<<<< Updated upstream
=======
import { PackageIcon, ShieldIcon, HourglassIcon, MapPinIcon } from "../components/SvgIcons";
>>>>>>> Stashed changes

export default function Checkout() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Success

  // Form states
  const [address, setAddress] = useState({
    address: user?.city && user?.state ? `${user.city}, ${user.state}` : "",
    city: user?.city || "",
    state: user?.state || "",
    zipCode: user?.zipCode || "",
    country: user?.country || "India"
  });

  const [fetchingPin, setFetchingPin] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const loadProduct = async () => {
      try {
        setLoading(true);
        const res = await getProductDetail(productId);
        if (res.success && res.product) {
          setProduct(res.product);
        } else {
          setError("Product details could not be found.");
        }
      } catch (err) {
        console.error("Error loading product:", err);
        setError("Could not load product for checkout.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId, user, navigate]);

  // Automatic PIN Code Lookup handler
  const handleZipCodeChange = async (e) => {
    const val = e.target.value;
    setAddress((prev) => ({ ...prev, zipCode: val }));

    const cleanPin = val.trim().replace(/\s/g, "");
    if (cleanPin.length === 6 && /^\d{6}$/.test(cleanPin)) {
      setFetchingPin(true);
      const res = await fetchAddressByPincode(cleanPin);
      setFetchingPin(false);

      if (res && res.success) {
        setAddress((prev) => ({
          ...prev,
          city: res.city || prev.city,
          state: res.state || prev.state,
          country: res.country || "India",
        }));
        addToast(`Auto-filled location for PIN ${cleanPin}: ${res.city}, ${res.state}`, "success");
      } else {
        addToast(`No location details found for PIN code ${cleanPin}.`, "info");
      }
    }
  };

  // GPS Auto-Detect Location handler
  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      addToast("Geolocation is not supported by your browser.", "error");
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
            const zipVal = addr.postcode || address.zipCode;
            const countryVal = addr.country || "India";

            setAddress((prev) => ({
              ...prev,
              address: street,
              city: cityVal,
              state: stateVal,
              zipCode: zipVal,
              country: countryVal,
            }));

            addToast("Current location auto-detected successfully!", "success");
          } else {
            addToast("Unable to retrieve address details.", "error");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          addToast("Failed to retrieve GPS location.", "error");
        } finally {
          setDetectingGps(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        addToast("Location access denied or unavailable.", "error");
        setDetectingGps(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.address || !address.city || !address.state || !address.zipCode) {
      alert("Please fill in all shipping details.");
      return;
    }
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();

    try {
      setProcessingPayment(true);
      setError("");

      // Simulate network request delay for checkout validation
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Call API to purchase and create order
      const res = await purchaseProduct(product._id, address);

      if (res.success && res.order) {
        setCreatedOrder(res.order);
        
        // Remove from wishlist database-side
        try {
          const wishResponse = await getWishlist();
          const wishlistItems = wishResponse.products || [];
          if (wishlistItems.some((w) => w._id === product._id)) {
            await removeFromWishlist(product._id);
          }
        } catch (wishErr) {
          console.warn("Failed to clear wishlist item:", wishErr);
        }

        setStep(3);
      } else {
        setError(res.message || "Failed to place order. Please try again.");
      }
    } catch (err) {
      console.error("Error completing checkout:", err);
      setError("Order placement failed. Please try again.");
    } finally {
      setProcessingPayment(false);
    }
  };

  if (loading) {
    return (
      <div className="checkout-loading">
        <div className="checkout-spinner"></div>
        <p>Loading secure checkout portal...</p>
      </div>
    );
  }

  if (error && step !== 3) {
    return (
      <div className="checkout-error-view">
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
          <button onClick={() => navigate(-1)} className="back-btn">Go Back</button>
        </div>
      </div>
    );
  }

  const currency = user?.currency || "INR (₹)";

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        
        {/* Left Side: Steps Panel */}
        <div className="checkout-steps-panel">
          
          <div className="progress-bar-wrapper">
            <div className={`progress-step ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}>
              <div className="step-num">1</div>
              <span>Shipping Address</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`}>
              <div className="step-num">2</div>
              <span>Payment Details</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step === 3 ? "active completed" : ""}`}>
              <div className="step-num">3</div>
              <span>Order Created</span>
            </div>
          </div>

          <div className="step-content-card">
            {step === 1 && (
              <form onSubmit={handleAddressSubmit} className="checkout-form">
                
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h2>Shipping & Delivery Address</h2>
                  <button
                    type="button"
                    onClick={handleDetectGps}
                    className="detect-location-btn"
                    disabled={detectingGps}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 12px",
                      border: "1px solid #00a49f",
                      borderRadius: "8px",
                      background: "#f0fdfa",
                      color: "#00a49f",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    {detectingGps ? (
                      <>
                        <HourglassIcon size={14} className="spin-icon" /> Auto-Detecting...
                      </>
                    ) : (
                      <>
                        <MapPinIcon size={14} /> Auto-Detect GPS
                      </>
                    )}
                  </button>
                </div>

                <p className="form-subtext">Specify where you would like this product shipped.</p>
                
                {/* Pincode with Auto-Fetch */}
                <div className="form-row">
                  <div className="form-group half">
                    <label htmlFor="zipCode">
                      Pincode / Zip Code * {fetchingPin && <span style={{ color: "#00a49f", fontSize: "0.75rem" }}>(Auto-fetching city...)</span>}
                    </label>
                    <input
                      type="text"
                      id="zipCode"
                      value={address.zipCode}
                      onChange={handleZipCodeChange}
                      placeholder="E.g., 400001 or 110001"
                      required
                    />
                  </div>

                  <div className="form-group half">
                    <label htmlFor="country">Country *</label>
                    <input
                      type="text"
                      id="country"
                      value={address.country}
                      onChange={(e) => setAddress({ ...address, country: e.target.value })}
                      placeholder="E.g., India"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group half">
                    <label htmlFor="city">City (Auto-filled by PIN) *</label>
                    <input
                      type="text"
                      id="city"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="E.g., Mumbai"
                      required
                    />
                  </div>

                  <div className="form-group half">
                    <label htmlFor="state">State (Auto-filled by PIN) *</label>
                    <input
                      type="text"
                      id="state"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      placeholder="E.g., Maharashtra"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Street Address / Area *</label>
                  <input
                    type="text"
                    id="address"
                    value={address.address}
                    onChange={(e) => setAddress({ ...address, address: e.target.value })}
                    placeholder="E.g., Flat 12B, Green Meadows, Sector 4"
                    required
                  />
                </div>

                <button type="submit" className="checkout-btn">
                  Confirm Location & Continue
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handlePaymentSubmit} className="checkout-form">
                <h2>Choose Payment Method</h2>
                <div className="escrow-notice-badge">
                  🛡️ <strong>Veltrix COD Protection:</strong> Cash on Delivery is the only available option. You will pay in cash upon receiving the product.
                </div>
                
                <div className="payment-options-list">
                  <div className="payment-option-item selected">
                    <input type="radio" id="cod" checked readOnly />
                    <label htmlFor="cod" className="payment-lbl">
                      <span className="lbl-title">💵 Cash on Delivery (COD)</span>
                      <span className="lbl-desc">Pay cash to delivery executive upon product receipt.</span>
                    </label>
                  </div>

                  <div className="payment-option-item disabled">
                    <input type="radio" id="card" disabled />
                    <label htmlFor="card" className="payment-lbl">
                      <span className="lbl-title">💳 Credit / Debit Card (Unavailable)</span>
                      <span className="lbl-desc">Online payment is currently disabled in your area.</span>
                    </label>
                  </div>

                  <div className="payment-option-item disabled">
                    <input type="radio" id="upi" disabled />
                    <label htmlFor="upi" className="payment-lbl">
                      <span className="lbl-title">📱 UPI / Net Banking (Unavailable)</span>
                      <span className="lbl-desc">Online payment is currently disabled in your area.</span>
                    </label>
                  </div>
                </div>

                {error && <p className="form-error-msg">⚠️ {error}</p>}

                <div className="actions-wrapper">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="back-step-btn"
                    disabled={processingPayment}
                  >
                    ← Back to Address
                  </button>
                  <button
                    type="submit"
                    className={`checkout-btn pay ${processingPayment ? "processing" : ""}`}
                    disabled={processingPayment}
                  >
                    {processingPayment ? "Placing COD Order..." : `Place COD Order: ${formatPrice(product.price, currency)}`}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="checkout-success">
                <div className="success-icon-badge">✓</div>
                <h2>Order Placed Successfully!</h2>
                <p className="success-sub">
                  Your order is booked. Total amount <strong>{formatPrice(product?.price, currency)}</strong> is payable in cash upon delivery.
                </p>

                <div className="success-details-card">
                  <p><strong>Order ID:</strong> {createdOrder?._id}</p>
                  <p><strong>Product Name:</strong> {product?.title}</p>
                  <p><strong>Seller Account:</strong> {product?.seller?.name || "Platform Merchant"}</p>
                  <p><strong>Delivery Location:</strong> {address.address}, {address.city}, {address.state} - {address.zipCode}</p>
                  <p><strong>Order Status:</strong> <span className="status-badge pending">Pending COD Acceptance</span></p>
                  <p className="notif-notice">🔔 Notification sent to seller to accept and pack your item.</p>
                </div>

                <button onClick={() => navigate("/dashboard")} className="checkout-btn goto-dash">
                  Go to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Order Summary Panel */}
        {step !== 3 && (
          <aside className="checkout-summary-panel">
            <h3>Order Summary</h3>
            
            <div className="summary-product-card">
              <div className="summary-emoji-avatar">📦</div>
              <div className="summary-product-meta">
                <h4>{product?.title}</h4>
                <span className="summary-category">{product?.category}</span>
                <p className="summary-seller">Seller: {product?.seller?.name || "Registered Partner"}</p>
              </div>
            </div>

            <div className="summary-charges">
              <div className="charge-row">
                <span>Price</span>
                <span>{formatPrice(product?.price, currency)}</span>
              </div>
              <div className="charge-row">
                <span>Shipping Fee</span>
                <span className="free-tag">FREE</span>
              </div>
              <div className="charge-row">
                <span>Payment Protection Charge</span>
                <span className="free-tag">INCLUDED</span>
              </div>
              <div className="divider"></div>
              <div className="charge-row total">
                <span>Total COD Amount</span>
                <span>{formatPrice(product?.price, currency)}</span>
              </div>
            </div>

            <div className="checkout-trust-badges">
              <p>🛡️ Secure COD Booking</p>
              <p>📦 100% Purity Escrow Guarantee</p>
            </div>
          </aside>
        )}

      </div>
    </main>
  );
}
