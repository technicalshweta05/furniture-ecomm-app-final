


import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const adminToken = localStorage.getItem("adminToken");

  return adminToken
    ? <Outlet />
    : <Navigate to="/login" replace />;
}
