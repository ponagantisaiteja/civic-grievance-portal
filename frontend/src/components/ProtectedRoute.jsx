import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role, children }) {
const { user } = useAuth();

if (!user || user.role !== role) {
const redirectTo = role === "OFFICE" ? "/office/login" : "/citizen/login";
return <Navigate to={redirectTo} replace />;
}

return children;
}