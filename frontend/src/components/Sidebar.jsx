import React from 'react';
import { NavLink } from 'react-router-dom';
import "../css/sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="navbar-logo">
        Dhrumil<span className="dot">.</span>
      </div>
      <nav className="menu">
        <NavLink to="/admin">📊 Dashboard</NavLink>
        <NavLink to="/admin/allproduct">🧾 All Products</NavLink>
        <NavLink to="/admin/addproduct">➕ Add Product</NavLink>
        <NavLink to="/admin/allcategories">🛍️ Categories</NavLink>
        <NavLink to="/admin/addcategories">➕ Add Categories</NavLink>
        <NavLink to="/admin/allsubcategories">🏷️ Sub Categories</NavLink>
        <NavLink to="/admin/subcategories">➕ Add SubCategories</NavLink>
        <NavLink to="/admin/orderproduct">➕ Order</NavLink>
        <NavLink to="/admin/admincontact">💬Contact</NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
