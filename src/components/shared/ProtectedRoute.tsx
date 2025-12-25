import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext.tsx";

export default function ProtectedRoute() {
    const { isAuthenticated, isInitialized } = useAuth();

    if (!isInitialized) {
        return <div>Loading...</div>;
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
}
