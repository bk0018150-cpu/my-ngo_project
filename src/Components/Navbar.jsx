import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sfNav-main">
      <div className="sfNav-container">
        {/* Logo */}
        <Link to="/" className="logo-container">
          <img src={logo} alt="Logo" className="logo" />
        </Link>

        {/* Hamburger */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Navigation Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link className="sfNav-link" to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link className="sfNav-link" to="/about" onClick={() => setMenuOpen(false)}>
            About Us
          </Link>

          <Link className="sfNav-link" to="/team" onClick={() => setMenuOpen(false)}>
            Our Team
          </Link>

          <Link className="sfNav-link" to="/supporters" onClick={() => setMenuOpen(false)}>
            Partner & Supporters
          </Link>

          <Link className="sfNav-link" to="/contact" onClick={() => setMenuOpen(false)}>
            Contact Us
          </Link>

          <Link className="sfNav-link" to="/register" onClick={() => setMenuOpen(false)}>
            Register
          </Link>

          <Link className="sfNav-link" to="/login" onClick={() => setMenuOpen(false)}>
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;