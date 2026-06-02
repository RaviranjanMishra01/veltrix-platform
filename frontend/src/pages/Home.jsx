import "./Home.css";
import { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AllProducts, getWishlist, addToWishlist, removeFromWishlist } from "../APIS/authApi";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/format";

/* Map category strings to emoji icons */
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

/* Individual product card (Minimalist design matching image) */
function ProductCard({ product, isWishlisted, onToggleWishlist, currency }) {
  const { _id, title, name, price, category, brand, image, seller } = product;

  return (
    <div className="estore-product-card">
      <Link to={`/product/${_id}`} className="card-link-wrapper">
        
        {/* Grey Image Background Wrapper */}
        <div className="card-image-container">
          {image ? (
            <img src={image} alt={title || name} className="card-product-image" loading="lazy" />
          ) : (
            <div className="card-image-placeholder-emoji">
              <span>{getCategoryIcon(category)}</span>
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
            {isWishlisted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#ff5722" stroke="#ff5722" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Text Body */}
        <div className="card-info-section">
          <div className="price-row">
            <span className="current-price">{formatPrice(price, currency)}</span>
            {brand === "Xiaomi" && <span className="original-price">{formatPrice(price * 1.3, currency)}</span>}
          </div>
          <h4 className="product-title">{title || name}</h4>
          <p className="product-brand">{brand || seller?.name || "Veltrix Verified Seller"}</p>
        </div>

      </Link>
    </div>
  );
}

/* Active categories derived from products */
function useCategories(products) {
  const all = ["All"];
  const seen = new Set();
  products.forEach(({ category }) => {
    if (category && !seen.has(category)) {
      seen.add(category);
      all.push(category);
    }
  });
  return all;
}

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  const catalogRef = useRef(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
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

  const handleBuy = (productId) => {
    if (!user) {
      alert("Please login to purchase products.");
      navigate("/login");
      return;
    }
    navigate(`/checkout/${productId}`);
  };

  const handleToggleWishlist = async (productId) => {
    if (!user) {
      alert("Please login to manage your wishlist.");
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
      } else {
        await addToWishlist(productId);
        setWishlistIds((prev) => {
          const next = new Set(prev);
          next.add(productId);
          return next;
        });
      }
    } catch (err) {
      console.error("Wishlist toggle error:", err);
    }
  };

  const categories = useCategories(products);

  const displayed =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  // Find Cast Lights or fallback product for Right Hero Card
  const rightHeroProduct = products.find(p => p.title?.toLowerCase().includes("cast") || p.title?.toLowerCase().includes("light")) || products[0];

  const handleBuyRightProduct = () => {
    if (rightHeroProduct) {
      handleBuy(rightHeroProduct._id);
    } else {
      scrollToCatalog();
    }
  };

  return (
    <main className="estore-homepage">
      
      {/* Hero Section Grid */}
      <section className="hero-grid-section">
        <div className="hero-grid-container">
          
          {/* Left Hero Card */}
          <div className="hero-card-left" style={{ backgroundImage: `url('/assets/hero_interior.png')` }}>
            <div className="hero-overlay-badge">
              <span className="badge-bolt-icon">⚡</span>
              <span>Complete your interior with a minimalist designer chandelier</span>
            </div>
            
            <div className="hero-translucent-bar">
              <div className="bar-product-info">
                <img src="/assets/minimal_chair.png" alt="Minimal Chair Thumbnail" className="bar-thumb" />
                <div className="bar-text">
                  <h4>Minimal chair</h4>
                  <p>Yoell</p>
                </div>
              </div>
              <div className="bar-pagination">
                <button className="pag-btn">❮</button>
                <span className="pag-indicator">1/5</span>
                <button className="pag-btn">❯</button>
              </div>
            </div>
          </div>

          {/* Right Hero Card */}
          <div className="hero-card-right">
            <div className="right-card-header">
              <div className="color-dots">
                <span className="dot dot-gray"></span>
                <span className="dot dot-black"></span>
                <span className="dot dot-orange"></span>
              </div>
            </div>
            
            <div className="right-product-image-wrap">
              <img src="/assets/hanging_lamp.png" alt="Cast Lights Pendant" className="right-product-image" />
            </div>

            <div className="right-card-footer">
              <div className="right-text-wrap">
                <h3>Cast Lights</h3>
                <p>GlowGalore Store</p>
              </div>
              
              <button onClick={handleBuyRightProduct} className="add-to-cart-btn">
                Add to cart <span className="btn-price">$45.90</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Products Directory */}
      <section ref={catalogRef} className="products-section">
        <div className="section-title-block-horizontal">
          <h2 className="section-title-popular">Popular products</h2>
          
          {/* Filter Bar Pills */}
          {!loading && categories.length > 1 && (
            <div className="category-pills-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-pill-btn${activeFilter === cat ? " active" : ""}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat === "All" ? "All products" : cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Cards Grid */}
        <div className="estore-products-grid">
          {loading ? (
            /* Skeleton placeholders */
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : displayed.length > 0 ? (
            displayed.map((product) => (
              <ProductCard 
                key={product._id} 
                product={product} 
                isWishlisted={wishlistIds.has(product._id)}
                onToggleWishlist={handleToggleWishlist}
                currency={user?.currency || "INR (₹)"}
              />
            ))
          ) : (
            <div className="empty-state">
              <div className="icon">📦</div>
              <p>No listings matches this category right now.</p>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
