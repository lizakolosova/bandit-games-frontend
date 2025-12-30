// src/components/shared/AdminRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { hasRole } from "../../context/roles";

export default function AdminRoute() {
    const { keycloak, isInitialized  } = useAuth();

    if (!isInitialized) return <div>Loading.</div>;
    if (!keycloak?.authenticated) return <Navigate to="/" replace />;

    const isAdmin = hasRole(keycloak, "ADMIN");
    return isAdmin ? <Outlet /> : <Navigate to="/main" replace />;
}