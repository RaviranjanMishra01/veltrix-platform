import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Company Bio column */}
        <div className="footer-column bio">
          <div className="footer-logo">
            <span className="logo-dot"></span>
            Veltrix
          </div>
          <p className="footer-bio-text">
            A premium local classifieds marketplace to buy and sell mobiles, cars, bikes, electronics, furniture, books, and pets nearby.
          </p>
        </div>

        {/* Directory links column */}
        <div className="footer-column links">
          <h4>Platform Directory</h4>
          <nav className="footer-nav">
            <Link to="/">Classifieds Ads Catalog</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Support</Link>
          </nav>
        </div>

        {/* Governance / Legal links column */}
        <div className="footer-column links">
          <h4>Platform Governance</h4>
          <nav className="footer-nav">
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
        </div>

      </div>

      {/* Copyright row */}
      <div className="footer-bottom">
        <p className="copyright">
          © {new Date().getFullYear()} Veltrix Platform Inc. All rights reserved. Local Classifieds Marketplace Platform.
        </p>
      </div>
    </footer>
  );
}
