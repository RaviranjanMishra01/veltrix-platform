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
        <div className="skeleton-line full" />
      </div>
    </div>
  );
}

/* Individual product card */
function ProductCard({ product, isWishlisted, onBuy, onToggleWishlist, currency }) {
  const { _id, title, name, description, price, category, condition, brand, city, image } = product;

  return (
    <div className="product-card">
      <Link to={`/product/${_id}`} style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", height: "100%", flex: 1 }}>
        <div className="card-image-wrap">
          {image ? (
            <img src={image} alt={title || name} loading="lazy" />
          ) : (
            <div className="card-image-placeholder">
              <span>{getCategoryIcon(category)}</span>
            </div>
          )}
          {category && <span className="card-badge">{category}</span>}
          
          {/* Wishlist Button Overlay */}
          <button
            className={`card-wishlist-btn${isWishlisted ? " active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist(_id);
            }}
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            {isWishlisted ? "❤️" : "🤍"}
          </button>
        </div>

        <div className="card-body">
          <p className="card-category">
            {brand ? `${brand} • ` : ""}{condition || "Used"}
          </p>
          <h3 className="card-name">{title || name}</h3>
          {description && <p className="card-description">{description}</p>}
          <div className="card-footer">
            <p className="card-price">
              {formatPrice(price, currency)}
              {city && <span className="card-loc-span">📍 {city}</span>}
            </p>
            <button 
              className="card-btn" 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBuy(_id);
              }}
            >
              Buy
            </button>
          </div>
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

  return (
    <main>
      {/* ── Section 1: Hero Section ── */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">Verified P2P Classifieds Hub</span>
          <h1 className="hero-title">
            Find Mapped <em>Classifieds</em>
          </h1>
          <p className="hero-desc">
            Buy and sell mobiles, cars, bikes, electronics, furniture, books, and more. Confirmed Cash on Delivery (COD) is available for all listings with escrow security protection.
          </p>
          <div className="hero-actions">
            <button onClick={scrollToCatalog} className="hero-primary-btn">
              Browse Listings
            </button>
            <button onClick={() => navigate("/about")} className="hero-secondary-btn">
              Trust & COD Guarantee
            </button>
          </div>
        </div>
      </section>

      {/* ── Section 2: Core Propositions Bar ── */}
      <section className="home-features-banner">
        <div className="feature-badge-card">
          <span className="feature-badge-icon">💵</span>
          <div className="feature-badge-text">
            <h3>COD Shipping</h3>
            <p>Pay cash when items arrive</p>
          </div>
        </div>
        <div className="feature-badge-card">
          <span className="feature-badge-icon">📍</span>
          <div className="feature-badge-text">
            <h3>Local Mapping</h3>
            <p>Filter deals in your city</p>
          </div>
        </div>
        <div className="feature-badge-card">
          <span className="feature-badge-icon">🛡️</span>
          <div className="feature-badge-text">
            <h3>Escrow Protected</h3>
            <p>Payment released on confirmation</p>
          </div>
        </div>
      </section>

      {/* ── Section 3: Product Catalog Directory ── */}
      <section ref={catalogRef} className="products-section">
        <div className="section-title-block">
          <h2>Marketplace Listings</h2>
          <p className="subtitle">
            Explore verified peer-to-peer offers filtered by category and location.
          </p>
        </div>

        {/* Filter Bar */}
        {!loading && categories.length > 1 && (
          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn${activeFilter === cat ? " active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {getCategoryIcon(cat)} {cat}
              </button>
            ))}
          </div>
        )}

        <div className="products-grid">
          {loading ? (
            /* Skeleton placeholders */
            Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          ) : displayed.length > 0 ? (
            displayed.map((product) => (
              <ProductCard 
                key={product._id} 
                product={product} 
                isWishlisted={wishlistIds.has(product._id)}
                onBuy={handleBuy}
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

      {/* ── Section 4: Merchant Onboarding CTA ── */}
      <section className="merchant-cta-section">
        <div className="merchant-cta-card">
          <div className="merchant-cta-content">
            <h2>List Your Own <em>Items for Sale</em></h2>
            <p>
              Got a mobile, car, bike, book, or furniture to sell? List it on Veltrix today. Select your city, set negotiation availability, choose Cash on Delivery, and reach buyers near you instantly.
            </p>
          </div>
          <button onClick={() => navigate("/dashboard")} className="merchant-cta-btn">
            List an Item Now
          </button>
        </div>
      </section>

      {/* ── Section 5: Trust & Quality Assurance ── */}
      <section className="trust-section">
        <div className="section-title-block">
          <h2>Peer-to-Peer Safety Standards</h2>
          <p className="subtitle">Every classified listing is designed to protect both buyers and sellers.</p>
        </div>
        <div className="trust-card-grid">
          <div className="trust-card">
            <span className="trust-icon">🛡️</span>
            <h3>COD Escrow Guarantee</h3>
            <p>
              Under our COD escrow system, the delivery agent handles the cash payment. The funds are held secure by the platform and only released to the seller after the buyer verifies the product.
            </p>
            <div className="trust-list">
              <span className="trust-list-item"><span className="trust-check">✓</span> Verify product upon delivery</span>
              <span className="trust-list-item"><span className="trust-check">✓</span> Cash released only after confirmation</span>
              <span className="trust-list-item"><span className="trust-check">✓</span> Zero risk of pre-payment scams</span>
            </div>
          </div>

          <div className="trust-card">
            <span className="trust-icon">📍</span>
            <h3>Localized Ad Mapping</h3>
            <p>
              We prioritize showing you listings within your city or region. Negotiate and arrange for direct pickup or standard Cash on Delivery shipping options.
            </p>
            <div className="trust-list">
              <span className="trust-list-item"><span className="trust-check">✓</span> City-level location filtering</span>
              <span className="trust-list-item"><span className="trust-check">✓</span> Negotiable price flags</span>
              <span className="trust-list-item"><span className="trust-check">✓</span> Direct contact options</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
