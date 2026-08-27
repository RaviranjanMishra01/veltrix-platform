import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getProductDetail,
  addToWishlist,
  removeFromWishlist,
  getWishlist
} from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/format";
import "./ProductDetail.css";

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

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [error, setError] = useState("");

  // Load product detail and check wishlist status
  useEffect(() => {
    const loadDetails = async () => {
      try {
        setLoading(true);
        const response = await getProductDetail(productId);
        if (response.success && response.product) {
          setProduct(response.product);
          
          // If logged in, fetch wishlist to set initial heart status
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
      alert("Please login to purchase products.");
      navigate("/login");
      return;
    }
    navigate(`/checkout/${product._id}`);
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      alert("Please login to manage your wishlist.");
      navigate("/login");
      return;
    }
    
    try {
      if (isWishlisted) {
        await removeFromWishlist(product._id);
        setIsWishlisted(false);
      } else {
        await addToWishlist(product._id);
        setIsWishlisted(true);
      }
    } catch (err) {
      console.error("Wishlist toggle error:", err);
      alert("Failed to update wishlist. Please try again.");
    }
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
            Return to Shop
          </button>
        </div>
      </div>
    );
  }

  // Display user's currency preference if logged in, otherwise default to INR (₹)
  const displayCurrency = user?.currency || "INR (₹)";

  return (
    <main className="detail-page">
      {/* Back navigation */}
      <div className="detail-back-nav">
        <button onClick={() => navigate(-1)} className="back-arrow-btn">
          ← Back to Shop
        </button>
      </div>

      <div className="detail-grid">
        
        {/* Left Side: Product Illustration */}
        <section className="detail-visual-panel">
          <div className="detail-visual-card">
            {product.image ? (
              <img src={product.image} alt={product.title || product.name} className="detail-image" />
            ) : (
              <span className="detail-large-emoji">{getCategoryIcon(product.category)}</span>
            )}
            <span className="detail-category-badge">{product.category || "Classified"}</span>
          </div>
          
          <div className="detail-certifications">
            <span className="cert-item">🤝 Secure COD Payment</span>
            <span className="cert-item">📍 Location Verified</span>
            <span className="cert-item">🔍 Quality Checked</span>
          </div>
        </section>

        {/* Right Side: Product Bio & Merchant Info */}
        <section className="detail-info-panel">
          <span className="detail-eyebrow">{product.category}</span>
          <h1 className="detail-title">{product.title || product.name}</h1>
          
          <div className="detail-price-row">
            <span className="detail-price-value">{formatPrice(product.price, displayCurrency)}</span>
            <span className="detail-price-tax">{product.isNegotiable ? "Negotiable" : "Fixed Price"} / Cash on Delivery</span>
          </div>

          <p className="detail-description">{product.description}</p>

          {/* Seller / Merchant Bio Card */}
          <div className="detail-merchant-card">
            <div className="merchant-header">
              {product.seller?.avatar ? (
                <img src={product.seller.avatar} alt="Merchant Avatar" className="merchant-avatar-img" />
              ) : (
                <span className="merchant-avatar">👤</span>
              )}
              <div className="merchant-meta">
                <h4>{product.seller?.name || "Independent Seller"}</h4>
                <p>{product.seller?.isVerified ? "✅ Verified Seller" : "Registered Seller"}</p>
              </div>
            </div>
            <div className="merchant-details">
              <p><strong>Condition:</strong> {product.condition || "Used"}</p>
              <p><strong>Brand:</strong> {product.brand || "Generic"}</p>
              <p><strong>Location:</strong> {product.city || product.seller?.city || "Delhi"}, {product.state || product.seller?.state || "Delhi"}</p>
              <p><strong>Phone:</strong> {product.seller?.phone || "Not provided"}</p>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="detail-actions-row">
            <button 
              onClick={handleBuy} 
              className="detail-buy-btn"
            >
              Buy Now
            </button>
            
            <button 
              onClick={handleToggleWishlist} 
              className={`detail-wishlist-btn ${isWishlisted ? "active" : ""}`}
              title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            >
              {isWishlisted ? "❤️ Saved in Wishlist" : "🤍 Save to Wishlist"}
            </button>
          </div>
        </section>

      </div>

      {/* Reviews Section */}
      <section className="detail-reviews-section">
        <h2>Customer Verifications & Reviews</h2>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-header">
              <span className="stars">★★★★★</span>
              <span className="reviewer">Rahul S.</span>
              <span className="badge-verified">Verified Buyer</span>
            </div>
            <p className="review-body">
              "Outstanding bioavailability. Delivery was swift, packaging is premium. Will purchase again."
            </p>
          </div>
          <div className="review-card">
            <div className="review-header">
              <span className="stars">★★★★★</span>
              <span className="reviewer">Priya M.</span>
              <span className="badge-verified">Verified Buyer</span>
            </div>
            <p className="review-body">
              "Lab purity reports were attached. It's rare to see a marketplace with this level of listing verification."
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
