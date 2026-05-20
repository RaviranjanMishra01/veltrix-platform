import "./Home.css";
import { useEffect, useState } from "react";
import { AllProducts } from "../APIS/authApi";

/* Map category strings to emoji icons used in the placeholder */
const CATEGORY_ICONS = {
  vitamin: "💊",
  supplement: "🧴",
  protein: "💪",
  collagen: "✨",
  sleep: "🌙",
  biotin: "🌿",
};

const getCategoryIcon = (category = "") => {
  const key = Object.keys(CATEGORY_ICONS).find((k) =>
    category.toLowerCase().includes(k),
  );
  return key ? CATEGORY_ICONS[key] : "🫙";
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
function ProductCard({ product }) {
  const { name, description, price, category, image } = product;

  return (
    <div className="product-card">
      <div className="card-image-wrap">
        {image ? (
          <img src={image} alt={name} loading="lazy" />
        ) : (
          <div className="card-image-placeholder">
            <span>{getCategoryIcon(category)}</span>
          </div>
        )}
        {category && <span className="card-badge">{category}</span>}
      </div>

      <div className="card-body">
        <p className="card-category">{category || "Supplement"}</p>
        <h3 className="card-name">{name}</h3>
        {description && <p className="card-description">{description}</p>}
        <div className="card-footer">
          <p className="card-price">
            ${Number(price).toFixed(2)}
            <span>/ bottle</span>
          </p>
          <button className="card-btn">Buy now</button>
        </div>
      </div>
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
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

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

  const categories = useCategories(products);

  const displayed =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <main>
      {/* ── Header ── */}
      <header className="shop-header">
        <span className="eyebrow">Curated for you</span>
        <h1>
          Shop <em>Supplements</em>
        </h1>
        <p className="sub">
          Science-backed formulas to support your hair, skin, sleep, and overall
          wellness.
        </p>
      </header>

      {/* ── Filter Bar (only once products load) ── */}
      {!loading && categories.length > 1 && (
        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn${activeFilter === cat ? " active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* ── Products Grid ── */}
      <section className="products-section">
        <div className="products-grid">
          {loading ? (
            /* Skeleton placeholders */
            Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          ) : displayed.length > 0 ? (
            displayed.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="empty-state">
              <div className="icon">🫙</div>
              <p>No products available right now.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
