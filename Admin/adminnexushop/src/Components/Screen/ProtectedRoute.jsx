import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  if (!token) {
    return <Navigate to="/miraluxe/admin/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (decoded.exp < currentTime) {
      localStorage.removeItem("adminToken");
      return <Navigate to="/miraluxe/admin/login" replace />;
    }
  } catch (error) {
    localStorage.removeItem("adminToken");
    return <Navigate to="/miraluxe/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
