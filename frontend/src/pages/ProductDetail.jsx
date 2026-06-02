import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getProductDetail,
  addToWishlist,
  removeFromWishlist,
  getWishlist
} from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/format";
import "./ProductDetail.css";
import { MapPinIcon, ShieldIcon, PhoneIcon, getCategorySvg } from "../components/SvgIcons";

const formatRelativeDate = (dateString) => {
  if (!dateString) return "Recent";
  const date = new Date(dateString);
  const now = new Date();
  
  const diffTime = now - date;
  if (diffTime < 0) return "Recent";
  
  const diffMinutes = Math.floor(diffTime / (1000 * 60));
  if (diffMinutes < 60) return `${diffMinutes} mins ago`;
  
  const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
  if (diffHours < 24) return `${diffHours} hours ago`;
  
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
};

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [error, setError] = useState("");
  const [showPhone, setShowPhone] = useState(false);

  // Load product detail and check wishlist status
  useEffect(() => {
    const loadDetails = async () => {
      try {
        setLoading(true);
        const response = await getProductDetail(productId);
        if (response.success && response.product) {
          setProduct(response.product);
          setSelectedImage(response.product.image || (response.product.images && response.product.images[0]) || "");
          
          if (user) {
            const wishResponse = await getWishlist();
            const wishlistItems = wishResponse.products || [];
            const found = wishlistItems.some((w) => w._id === response.product._id);
            setIsWishlisted(found);
          }
        } else {
          setError("Product details could not be found.");
        }
      } catch (err) {
        console.error("Error loading product detail:", err);
        setError("Error loading product details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    loadDetails();
  }, [productId, user]);

  const handleBuy = () => {
    if (!user) {
      addToast("Please login to purchase products.", "info");
      navigate("/login");
      return;
    }
    navigate(`/checkout/${product._id}`);
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      addToast("Please login to manage your wishlist.", "info");
      navigate("/login");
      return;
    }
    
    try {
      if (isWishlisted) {
        await removeFromWishlist(product._id);
        setIsWishlisted(false);
        addToast("Removed item from wishlist.", "success");
      } else {
        await addToWishlist(product._id);
        setIsWishlisted(true);
        addToast("Added item to wishlist!", "wishlist");
      }
    } catch (err) {
      console.error("Wishlist toggle error:", err);
      addToast("Failed to update wishlist.", "error");
    }
  };

  const handleStartChat = () => {
    if (!user) {
      addToast("Please login to chat with the seller.", "info");
      navigate("/login");
      return;
    }
    addToast(`Initiating secure chat connection with ${product.seller?.name || "the seller"}...`, "info");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="error-container">
        <div className="error-card">
          <span className="error-icon">⚠️</span>
          <p className="error-message">{error || "Product not found."}</p>
          <button onClick={() => navigate("/")} className="back-home-btn">
            Return to Marketplace
          </button>
        </div>
      </div>
    );
  }

  const displayCurrency = user?.currency || "INR (₹)";

  return (
    <main className="classified-detail-page">
      {/* Back Nav Link */}
      <div className="detail-back-nav">
        <button onClick={() => navigate(-1)} className="back-arrow-btn">
          ← Back to Results
        </button>
      </div>

      <div className="detail-layout-grid">
        
        {/* LEFT COLUMN: Gallery, specifications, description */}
        <div className="detail-left-column">
          
          {/* Gallery View */}
          <div className="detail-image-card">
            {selectedImage ? (
              <img src={selectedImage} alt={product.title} className="detail-primary-image" />
            ) : (
              <div className="detail-emoji-placeholder">
                {getCategorySvg(product.category, 64)}
              </div>
            )}
            <span className="detail-category-badge-floating">{product.category}</span>
          </div>

          {/* Image Thumbnails Slider */}
          {product.images && product.images.length > 1 && (
            <div className="detail-image-thumbnails">
              {product.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumbnail-item ${selectedImage === img ? "active" : ""}`}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={`thumbnail-${idx}`} />
                </div>
              ))}
            </div>
          )}

          {/* Specifications Card */}
          <div className="detail-specs-card">
            <h3>Specifications</h3>
            <div className="specs-grid-layout">
              <div className="spec-item">
                <span className="spec-label">Condition</span>
                <span className="spec-value highlight-badge">{product.condition || "Used"}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Brand / Model</span>
                <span className="spec-value">{product.brand || "Generic / Other"}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Negotiable</span>
                <span className="spec-value">{product.isNegotiable ? "Yes (Negotiate)" : "No (Fixed)"}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Delivery type</span>
                <span className="spec-value">{product.deliveryType || "Cash on Delivery"}</span>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="detail-desc-card">
            <h3>Description</h3>
            <p className="description-text-body">{product.description}</p>
          </div>

        </div>

        {/* RIGHT COLUMN: Price, seller, safety */}
        <div className="detail-right-column">
          
          {/* Card 1: Listing Details & Buy Button */}
          <div className="side-card price-details-side-card">
            <div className="side-price-row">
              <span className="side-price-tag">{formatPrice(product.price, displayCurrency)}</span>
              <button 
                onClick={handleToggleWishlist} 
                className={`side-wishlist-heart-btn ${isWishlisted ? "active" : ""}`}
                title="Save Ad"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={isWishlisted ? "#ff5722" : "none"} stroke={isWishlisted ? "#ff5722" : "currentColor"} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            
            <h1 className="side-listing-title">{product.title}</h1>
            
            <div className="side-listing-location-date">
              <span className="loc" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <MapPinIcon size={14} />
                <span>{product.city || "Delhi"}, {product.state || "Delhi"}</span>
              </span>
              <span className="dot">•</span>
              <span className="date">{formatRelativeDate(product.createdAt)}</span>
            </div>

            <button onClick={handleBuy} className="side-buy-now-action-btn">
              Make COD Purchase (Escrow)
            </button>
          </div>

          {/* Card 2: Seller Information */}
          <div className="side-card seller-info-side-card">
            <h3 className="side-section-heading">Seller Profile</h3>
            <div className="seller-profile-header">
              {product.seller?.avatar ? (
                <img src={product.seller.avatar} alt={product.seller.name} className="side-seller-avatar-img" />
              ) : (
                <div className="side-seller-avatar-placeholder">
                  {product.seller?.name ? product.seller.name[0].toUpperCase() : "U"}
                </div>
              )}
              <div className="side-seller-meta">
                <h4>{product.seller?.name || "Marketplace Seller"}</h4>
                <p className="seller-status-label">
                  {product.seller?.isVerified ? "Verified Merchant" : "Registered Member"}
                </p>
              </div>
            </div>

            <div className="seller-details-list">
              <p><strong>Member City:</strong> {product.seller?.city || "Delhi"}</p>
            </div>

            <div className="seller-actions-vertical-group">
              <button onClick={handleStartChat} className="seller-chat-action-btn">
                Chat with Seller
              </button>
              
              <button 
                onClick={() => setShowPhone(!showPhone)} 
                className="seller-phone-action-btn"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
              >
                <PhoneIcon size={16} />
                <span>{showPhone ? (product.seller?.phone || "No phone listed") : "Show Seller Phone"}</span>
              </button>
            </div>
          </div>

          {/* Card 3: Safety Transaction Guidelines */}
          <div className="side-card safety-guidelines-side-card">
            <h3 className="side-section-heading" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <ShieldIcon size={18} />
              <span>Safety Tips</span>
            </h3>
            <ul className="safety-points-list">
              <li>Meet seller in a safe, public location (e.g. metro station, mall).</li>
              <li>Inspect the product physically and verify working status before paying.</li>
              <li>Do not send advance online deposits or wire payments directly.</li>
              <li>Pay using Cash on Delivery or in-person Cash.</li>
            </ul>
          </div>

        </div>

      </div>
    </main>
  );
}
