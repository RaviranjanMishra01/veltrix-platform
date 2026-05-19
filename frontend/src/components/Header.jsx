import React from "react";
import "./Header.css";

export default Header => {
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <a href="/">Veltrix</a>
      </div>

      {/* Navigation */}
      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      </nav>
    </header>
  );
};
