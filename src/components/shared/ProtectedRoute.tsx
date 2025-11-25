
import { useKeycloak } from "@react-keycloak/web";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
    const { keycloak, initialized } = useKeycloak();

    if (!initialized) return <div>Loading...</div>;

    return keycloak?.authenticated ? <Outlet /> : <Navigate to="/" replace />;
}




