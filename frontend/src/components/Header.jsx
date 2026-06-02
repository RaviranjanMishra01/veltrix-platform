import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header-nav-bar">
      <div className="header-container">
        
        {/* Left Links */}
        <nav className="header-left-links">
          <Link to="/" className="header-nav-link">Catalog</Link>
          <Link to="/about" className="header-nav-link">About</Link>
          <Link to="/contact" className="header-nav-link">Delivery</Link>
          <Link to="/about" className="header-nav-link">Blog</Link>
          <Link to="/contact" className="header-nav-link">Support</Link>
        </nav>

        {/* Center Logo */}
        <div className="header-logo-center">
          <Link to="/" className="logo-link-wrap">
            <span className="logo-e">E</span><span className="logo-store">STORE</span>
          </Link>
        </div>

        {/* Right Icons & Actions */}
        <div className="header-right-actions">
          {/* Search Icon */}
          <button className="header-icon-button" title="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          {/* Wishlist Heart Icon */}
          <Link to={user ? "/dashboard" : "/login"} className="header-icon-button" title="My Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </Link>

          {/* Shopping Cart Icon */}
          <Link to={user ? "/dashboard" : "/login"} className="header-icon-button" title="Shopping Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </Link>

          {/* User Profile Icon */}
          <Link to={user ? "/dashboard" : "/login"} className="header-icon-button" title={user ? `Logged in as ${user.name}` : "Login / Register"}>
            {user?.avatar ? (
              <img src={user.avatar} alt="User Avatar" className="header-avatar-img" />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            )}
          </Link>

          {/* Minimal Sign Out Button */}
          {user && (
            <button onClick={logout} className="header-signout-btn" title="Sign Out">
              Sign Out
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
