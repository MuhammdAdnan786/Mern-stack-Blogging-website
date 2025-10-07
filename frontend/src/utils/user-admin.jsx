// src/utils/ProtectedRoute.js
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export const UserRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  return isAuthenticated ? children : <Navigate to="/signin" />;
};

export const AdminRoute = ({ children }) => {
  const { user, isAuthenticated } = useSelector((state) =>state.auth);
  return isAuthenticated && user.user.isAdmin ? children : <Navigate to="/signin" />;
};
