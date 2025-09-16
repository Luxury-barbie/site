import React from "react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h2>Fernider Classic</h2>
          <p>Quality you can trust, style you deserve.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <NavLink to="/" className="footer-link">Home</NavLink>
          <NavLink to="/product" className="footer-link">Products</NavLink>
          <NavLink to="/cart" className="footer-link">Cart</NavLink>
          <NavLink to="/about" className="footer-link">About</NavLink>
        </div>

        <div className="footer-socials">
          <h4>Follow Us</h4>
          <a href="#" target="_blank" rel="noreferrer"><FaFacebookF /> Facebook</a>
          <a href="#" target="_blank" rel="noreferrer"><FaTwitter /> Twitter</a>
          <a href="#" target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Fernider Classic. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
