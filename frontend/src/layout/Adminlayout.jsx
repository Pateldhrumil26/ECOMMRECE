import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import "../css/adminlayout.css";

const AdminLayout = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`admin-layout ${theme}`} data-theme={theme}>
      <Sidebar />

      <div className="admin-content">
        {/* Theme Toggle Button - top right */}
        <div className="admin-theme-toggle">
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
