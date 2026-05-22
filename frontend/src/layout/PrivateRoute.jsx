import { Navigate } from "react-router-dom";

// For logged-in users
export const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" />;
  }

  return children;
};

// For admin only
export const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/" />;
  }

  // Fix: compare as string OR number — role stored as string "1" from localStorage
  if (String(role) !== "1") {
    return <Navigate to="/home" />;
  }

  return children;
};
