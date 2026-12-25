import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role, children }) {
  const { token, user } = useAuth();

  if (!token || !user) {
    return <Navigate to={role === "ADMIN" ? "/office/login" : "/citizen/login"} replace />;
  }

  // Only ADMIN can access Office Portal; ADMIN can also view Citizen Portal if needed
  if (role === "ADMIN" && user.role !== "ADMIN") {
    return <Navigate to="/citizen" replace />;
  }

  return children;
}