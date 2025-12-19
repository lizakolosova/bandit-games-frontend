import { useKeycloak } from "@react-keycloak/web";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
    const { keycloak } = useKeycloak();

    // Don't wait for initialized flag, check if keycloak exists and has a token
    if (!keycloak) return <div>Loading Keycloak...</div>;

    // If we have a token, user is authenticated
    if (keycloak.token) {
        console.log('User authenticated with token');
        return <Outlet />;
    }

    // If authenticated property exists and is true
    if (keycloak.authenticated) {
        console.log('User authenticated');
        return <Outlet />;
    }

    // Not authenticated, redirect to login
    console.log('Not authenticated, redirecting to landing');
    return <Navigate to="/" replace />;
}