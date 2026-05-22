import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/navbar.css";

const Navbar = ({ cartCount }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="navbar-logo">
        Dhrumil<span className="dot">.</span>
      </div>

      {/* HAMBURGER BUTTON */}
      <div
        className="hamburger"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        ☰
      </div>

      {/* MENU LINKS */}
      <ul className={`navbar-links ${mobileMenu ? "active" : ""}`}>
        <li>
          <Link to="/home">HOME</Link>
        </li>

        <li>
          <Link to="/about">ABOUT</Link>
        </li>

        <li>
          <Link to="/contact">CONTACT</Link>
        </li>
  

        {/* CART AS TEXT LINK */}
        <li>
          <Link to="/cart">
            CART 
          </Link>
        </li>

        {/* LOGOUT AS TEXT BUTTON */}
        <li>
          <button className="logout-link" onClick={handleLogout}>
            LOGOUT
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
