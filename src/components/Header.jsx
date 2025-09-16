import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";
import { AppContext } from "../utils/AppContext";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useContext(AppContext);

  
  const count = cart.reduce((total, e) => total + e.quantity, 0);

  return (
    <header className="header">
      
      <div className="logo">Fernider Classic</div>

      
      <nav className={`nav ${isOpen ? "open" : ""}`}>
        <NavLink to="/" className="nav-link" onClick={() => setIsOpen(false)}>
          Home
        </NavLink>
        <NavLink
          to="/product"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          Products
        </NavLink>
        <NavLink
          to="/cart"
          className="nav-link cart"
          data-count={count > 0 ? count : null}
          onClick={() => setIsOpen(false)}
        >
          Cart
        </NavLink>
        <NavLink
          to="/about"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          About
        </NavLink>
      </nav>

      <div className={`menu-toggle ${isOpen ? "open" : ""}`} onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </header>
  );
};

export default Header;
