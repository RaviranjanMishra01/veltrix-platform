import "./Home.css";
import { useEffect, useState, useRef } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { AllProducts, getWishlist, addToWishlist, removeFromWishlist } from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/format";
import { MapPinIcon, SearchIcon, getCategorySvg } from "../components/SvgIcons";

const CATEGORIES = [
  { name: "Mobiles" },
  { name: "Cars" },
  { name: "Bikes" },
  { name: "Electronics" },
  { name: "Furniture" },
  { name: "Fashion" },
  { name: "Books" },
  { name: "Pets" },
];

const formatRelativeDate = (dateString) => {
  if (!dateString) return "Recent";
  const date = new Date(dateString);
  const now = new Date();
  
  // Calculate difference in milliseconds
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

/* Skeleton card shown while loading */
function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton-line short" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line full" />
      </div>
    </div>
  );
}

/* Individual classified listing card */
function ProductCard({ product, isWishlisted, onToggleWishlist, currency }) {
  const { _id, title, name, price, category, brand, condition, image, city, state, createdAt } = product;

  return (
    <div className="classified-product-card">
      <Link to={`` + `/product/${_id}`} className="card-link-wrapper">
        
        {/* Image wrapper */}
        <div className="card-image-container">
          {image ? (
            <img src={image} alt={title || name} className="card-product-image" loading="lazy" />
          ) : (
            <div className="card-image-placeholder-emoji">
              {getCategorySvg(category, 48)}
            </div>
          )}
          
          {/* Wishlist Button Overlay */}
          <button
            className={`card-heart-btn${isWishlisted ? " active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist(_id);
            }}
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? "#ff5722" : "none"} stroke={isWishlisted ? "#ff5722" : "currentColor"} strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>

          {/* Condition Badge */}
          {condition && (
            <span className="card-condition-badge">{condition}</span>
          )}
        </div>

        {/* Text Body */}
        <div className="card-info-section">
          <div className="price-row">
            <span className="current-price">{formatPrice(price, currency)}</span>
          </div>
          <h4 className="product-title" title={title || name}>{title || name}</h4>
          
          {brand && (
            <span className="product-brand-tag">{brand}</span>
          )}

          {/* Location and Date */}
          <div className="card-footer-location-row">
            <span className="location-text" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <MapPinIcon size={14} />
              <span>{city ? `${city}, ${state}` : "Delhi"}</span>
            </span>
            <span className="date-text">
              {formatRelativeDate(createdAt)}
            </span>
          </div>
        </div>

      </Link>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  // Load Filters from Search Parameters
  const queryFilter = searchParams.get("search") || "";
  const locationFilter = searchParams.get("location") || "";
  const categoryFilter = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  const recommendationsRef = useRef(null);

  const scrollToRecommendations = () => {
    recommendationsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await AllProducts();
        setProducts(response.data ?? []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Fetch wishlist IDs if user is logged in
  useEffect(() => {
    const fetchWishlistIds = async () => {
      if (user) {
        try {
          const response = await getWishlist();
          const ids = new Set((response.products || []).map((p) => p._id));
          setWishlistIds(ids);
        } catch (err) {
          console.error("Failed to fetch wishlist:", err);
        }
      } else {
        setWishlistIds(new Set());
      }
    };
    fetchWishlistIds();
  }, [user]);

  const handleToggleWishlist = async (productId) => {
    if (!user) {
      addToast("Please login to manage your wishlist.", "info");
      navigate("/login");
      return;
    }
    const isWishlisted = wishlistIds.has(productId);
    try {
      if (isWishlisted) {
        await removeFromWishlist(productId);
        setWishlistIds((prev) => {
          const next = new Set(prev);
          next.delete(productId);
          return next;
        });
        addToast("Removed item from wishlist.", "success");
      } else {
        await addToWishlist(productId);
        setWishlistIds((prev) => {
          const next = new Set(prev);
          next.add(productId);
          return next;
        });
        addToast("Added item to wishlist!", "wishlist");
      }
    } catch (err) {
      console.error("Wishlist toggle error:", err);
      addToast("Failed to update wishlist.", "error");
    }
  };

  const handleCategorySelect = (catName) => {
    const params = new URLSearchParams(searchParams);
    if (catName === "All" || categoryFilter === catName) {
      params.delete("category");
    } else {
      params.set("category", catName);
    }
    setSearchParams(params);
    scrollToRecommendations();
  };

  // Perform client-side dynamic filtering
  const displayedProducts = products.filter((product) => {
    const matchesSearch =
      !queryFilter ||
      product.title?.toLowerCase().includes(queryFilter.toLowerCase()) ||
      product.description?.toLowerCase().includes(queryFilter.toLowerCase()) ||
      product.brand?.toLowerCase().includes(queryFilter.toLowerCase());

    const matchesLocation =
      !locationFilter ||
      product.city?.toLowerCase().includes(locationFilter.toLowerCase()) ||
      product.state?.toLowerCase().includes(locationFilter.toLowerCase());

    const matchesCategory =
      !categoryFilter ||
      product.category?.toLowerCase() === categoryFilter.toLowerCase();

    return matchesSearch && matchesLocation && matchesCategory;
  });

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <main className="classifieds-homepage">
      
      {/* Category Navigation Sub-Header */}
      <div className="category-sub-nav">
        <div className="sub-nav-container">
          <button 
            className={`sub-nav-item ${!categoryFilter ? "active" : ""}`}
            onClick={() => handleCategorySelect("All")}
          >
            All Classifieds
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              className={`sub-nav-item ${categoryFilter === cat.name ? "active" : ""}`}
              onClick={() => handleCategorySelect(cat.name)}
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              {getCategorySvg(cat.name, 16)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Promotional Hero Banner */}
      <section className="promo-hero-section">
        <div className="promo-hero-container">
          <div className="promo-hero-content">
            <span className="promo-badge">Veltrix Verified Deals</span>
            <h1>Buy & Sell Local Products Instantly</h1>
            <p>
              Connect with verified sellers in your city. Post ads for free, negotiate prices, and check out safely with cash on delivery.
            </p>
            <div className="promo-actions">
              <button onClick={scrollToRecommendations} className="btn-primary-promo">
                Browse Recommendations
              </button>
              <button onClick={() => navigate(user ? "/dashboard" : "/login", { state: { openSellForm: true } })} className="btn-secondary-promo">
                Post an Ad (+ Sell)
              </button>
            </div>
          </div>
          <div className="promo-hero-graphics">
            <img src="/assets/hero_interior.png" alt="Classifieds Market" className="hero-banner-image" />
          </div>
        </div>
      </section>

      {/* Category Selection Circle Grid */}
      <section className="category-grid-section">
        <h2>Browse by Categories</h2>
        <div className="category-circles-grid">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.name} 
              className={`category-circle-card ${categoryFilter === cat.name ? "active" : ""}`}
              onClick={() => handleCategorySelect(cat.name)}
            >
              <div className="category-circle-icon">
                {getCategorySvg(cat.name, 28)}
              </div>
              <span className="category-circle-label">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendations & Product Listings */}
      <section ref={recommendationsRef} className="listings-section-container">
        
        {/* Horizontal Header Block */}
        <div className="listings-header-horizontal">
          <div className="listings-header-text">
            <h2>
              {queryFilter || locationFilter || categoryFilter ? "Filtered Listings" : "Fresh Recommendations"}
            </h2>
            {(queryFilter || locationFilter || categoryFilter) && (
              <p className="filters-summary-text">
                Showing {displayedProducts.length} items matching 
                {queryFilter && ` "${queryFilter}"`}
                {locationFilter && ` in "${locationFilter}"`}
                {categoryFilter && ` under "${categoryFilter}"`}
              </p>
            )}
          </div>
          
          {(queryFilter || locationFilter || categoryFilter) && (
            <button onClick={clearAllFilters} className="clear-filters-btn">
              Clear All Filters ✕
            </button>
          )}
        </div>

        {/* Product Cards Grid */}
        <div className="classifieds-products-grid">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          ) : displayedProducts.length > 0 ? (
            displayedProducts.map((product) => (
              <ProductCard 
                key={product._id} 
                product={product} 
                isWishlisted={wishlistIds.has(product._id)}
                onToggleWishlist={handleToggleWishlist}
                currency={user?.currency || "INR (₹)"}
              />
            ))
          ) : (
            <div className="empty-state-card">
              <div className="empty-state-svg-wrap" style={{ margin: "0 auto 16px", color: "var(--muted)" }}>
                <SearchIcon size={48} />
              </div>
              <h3>No matching listings found</h3>
              <p>We couldn't find any listings matching your search parameters. Try clearing filters or searching for something else.</p>
              <button onClick={clearAllFilters} className="clear-filters-btn-large">
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
