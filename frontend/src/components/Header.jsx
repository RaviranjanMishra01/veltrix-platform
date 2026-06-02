import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "./Header.css";
import { MapPinIcon, ChartIcon, StoreIcon, LogoutIcon, HourglassIcon, PlusIcon } from "./SvgIcons";

const POPULAR_CITIES = ["All India", "Delhi", "Mumbai", "Bengaluru", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];

export default function Header() {
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Search and Location States synchronized with URL
  const [searchQuery, setSearchQuery] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [showLocDropdown, setShowLocDropdown] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const locDropdownRef = useRef(null);
  const userDropdownRef = useRef(null);

  // Sync state with URL params on mount/update
  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
    setLocationInput(searchParams.get("location") || "");
  }, [searchParams]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (locDropdownRef.current && !locDropdownRef.current.contains(event.target)) {
        setShowLocDropdown(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    triggerFilter(searchQuery, locationInput);
  };

  const triggerFilter = (query, loc) => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    if (loc && loc !== "All India") params.set("location", loc);
    navigate(`/?${params.toString()}`);
  };

  const handleSelectLocation = (loc) => {
    setLocationInput(loc === "All India" ? "" : loc);
    setShowLocDropdown(false);
    triggerFilter(searchQuery, loc === "All India" ? "" : loc);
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
            const cityVal = addr.city || addr.town || addr.village || addr.municipality || "";
            setLocationInput(cityVal);
            setShowLocDropdown(false);
            triggerFilter(searchQuery, cityVal);
          } else {
            addToast("Could not detect city name.", "error");
          }
        } catch (err) {
          console.error("Reverse geocoding error:", err);
          addToast("Failed to find location city name.", "error");
        } finally {
          setDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        addToast("Location access denied.", "error");
        setDetecting(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSellClick = () => {
    if (!user) {
      addToast("Please login or register to list products for sale.", "info");
      navigate("/login");
      return;
    }
    // Redirect to dashboard and signal to open the Sell form
    navigate("/dashboard", { state: { openSellForm: true } });
  };

  return (
    <header className="header-nav-bar">
      <div className="header-container">
        
        {/* Brand Logo */}
        <div className="header-logo-section">
          <Link to="/" className="logo-link-wrap">
            <span className="logo-v">V</span>
            <span className="logo-eltrix">eltrix</span>
          </Link>
        </div>

        {/* Location Search Bar */}
        <div className="location-picker-wrapper" ref={locDropdownRef}>
          <div className="location-picker-input-box">
            <span className="picker-icon-left" onClick={() => setShowLocDropdown(!showLocDropdown)} style={{ cursor: "pointer" }}>
              <MapPinIcon size={18} />
            </span>
            <input
              type="text"
              className="location-picker-field"
              placeholder="All India"
              value={locationInput}
              onFocus={() => setShowLocDropdown(true)}
              onChange={(e) => {
                setLocationInput(e.target.value);
                setShowLocDropdown(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setShowLocDropdown(false);
                  triggerFilter(searchQuery, locationInput);
                }
              }}
            />
            <span 
              className={`picker-icon-chevron ${showLocDropdown ? "open" : ""}`} 
              onClick={() => setShowLocDropdown(!showLocDropdown)}
              style={{ cursor: "pointer" }}
            >
              ▼
            </span>
          </div>

          {showLocDropdown && (
            <div className="location-picker-dropdown">
              <button type="button" className="detect-location-dropdown-btn" onClick={handleDetectLocation}>
                {detecting ? (
                  <HourglassIcon size={16} className="spin-icon" style={{ marginRight: "6px" }} />
                ) : (
                  <MapPinIcon size={16} style={{ marginRight: "6px" }} />
                )}
                {detecting ? "Locating..." : "Use Current Location"}
              </button>
              <div className="popular-cities-label">POPULAR LOCATIONS</div>
              {(locationInput 
                ? POPULAR_CITIES.filter((city) => city.toLowerCase().includes(locationInput.toLowerCase()))
                : POPULAR_CITIES
              ).map((city) => (
                <div
                  key={city}
                  className="location-dropdown-option"
                  onClick={() => handleSelectLocation(city)}
                >
                  {city}
                </div>
              ))}
              {locationInput && POPULAR_CITIES.filter((city) => city.toLowerCase().includes(locationInput.toLowerCase())).length === 0 && (
                <div className="location-dropdown-no-results">Press Enter to search for "{locationInput}"</div>
              )}
            </div>
          )}
        </div>

        {/* Keyword Search Form */}
        <form onSubmit={handleSearchSubmit} className="keyword-search-form">
          <input
            type="text"
            className="keyword-search-input"
            placeholder="Find Cars, Mobile Phones, Laptops and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="keyword-search-submit-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </form>

        {/* Actions & Profiles */}
        <div className="header-right-actions-group">
          
          {/* Wishlist Heart Link */}
          <Link to={user ? "/dashboard" : "/login"} className="header-wishlist-link-icon" title="My Wishlist">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </Link>

          {/* User Section */}
          {user ? (
            <div className="user-profile-menu-container" ref={userDropdownRef}>
              <div className="profile-trigger-box" onClick={() => setShowUserDropdown(!showUserDropdown)}>
                {user.avatar ? (
                  <img src={user.avatar} alt="User Profile" className="header-user-avatar-img" />
                ) : (
                  <div className="header-user-avatar-placeholder">
                    {user.name ? user.name[0].toUpperCase() : "U"}
                  </div>
                )}
                <span className="profile-chevron-arrow">▼</span>
              </div>

              {showUserDropdown && (
                <div className="user-profile-dropdown-menu">
                  <div className="dropdown-user-info-card">
                    <span className="user-card-name">{user.name || "User Portal"}</span>
                    <span className="user-card-email">{user.email}</span>
                  </div>
                  <hr className="dropdown-divider-line" />
                  <Link to="/dashboard" className="dropdown-option-link" onClick={() => setShowUserDropdown(false)}>
                    <ChartIcon size={16} style={{ marginRight: "8px" }} /> Dashboard Overview
                  </Link>
                  <Link to="/dashboard" className="dropdown-option-link" onClick={() => setShowUserDropdown(false)}>
                    <StoreIcon size={16} style={{ marginRight: "8px" }} /> My Classified Ads
                  </Link>
                  <button onClick={() => { logout(); setShowUserDropdown(false); }} className="dropdown-logout-button">
                    <LogoutIcon size={16} style={{ marginRight: "8px" }} /> Logout Account
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="header-login-link-btn">
              Login
            </Link>
          )}

          {/* Sell Ad Button */}
          <button onClick={handleSellClick} className="header-sell-action-button">
            <PlusIcon size={14} className="sell-plus-icon-svg" />
            <span className="sell-text-label">SELL</span>
          </button>

        </div>

      </div>
    </header>
  );
}
