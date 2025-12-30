import { useKeycloak } from "@react-keycloak/web";
import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";

export default function ProtectedRoute() {
    const { keycloak, initialized } = useKeycloak();

    useEffect(() => {
        console.log('ProtectedRoute check:', {
            initialized,
            authenticated: keycloak?.authenticated,
            hasToken: !!keycloak?.token,
            token: keycloak?.token?.substring(0, 50) // First 50 chars
        });
    }, [initialized, keycloak?.authenticated, keycloak?.token]);

    if (!initialized) {
        return <div>Initializing authentication...</div>;
    }

    // Check both authenticated flag AND token presence
    const isAuthenticated = keycloak?.authenticated || !!keycloak?.token;

    if (!isAuthenticated) {
        console.log('Not authenticated, redirecting to landing');
        return <Navigate to="/" replace />;
    }

    console.log('Authenticated, rendering protected content');
    return <Outlet />;
}