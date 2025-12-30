// src/components/shared/AdminRoute.tsx
import { useKeycloak } from "@react-keycloak/web";
import { Navigate, Outlet } from "react-router-dom";
import { hasRole } from "../../context/roles";

export default function AdminRoute() {
    const { keycloak, initialized } = useKeycloak();

    if (!initialized) return <div>Loading.</div>;
    if (!keycloak?.authenticated) return <Navigate to="/" replace />;

    const isAdmin = hasRole(keycloak, "ADMIN");
    return isAdmin ? <Outlet /> : <Navigate to="/main" replace />;
}