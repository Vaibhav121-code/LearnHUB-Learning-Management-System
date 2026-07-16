import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Loader from "./Loader";

function ProtectedRoute({ children, role }) {
    const location = useLocation();
    const { user, loading } = useAuth();
    const allowedRoles = Array.isArray(role) ? role : [role].filter(Boolean);

    if (loading) {
        return <Loader label="Checking session" />;
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;
