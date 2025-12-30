import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../../auth/AuthContext"; // Update path as needed

export default function ProtectedRoute() {
    const { keycloak, isAuthenticated, isInitialized } = useAuth();

    useEffect(() => {
        console.log('ProtectedRoute check:', {
            initialized: isInitialized,
            authenticated: isAuthenticated,
            hasToken: !!keycloak?.token,
            token: keycloak?.token?.substring(0, 50)
        });
    }, [isInitialized, isAuthenticated, keycloak?.token]);

    if (!isInitialized) {
        return <div>Initializing authentication...</div>;
    }

    if (!isAuthenticated) {
        console.log('Not authenticated, redirecting to landing');
        return <Navigate to="/" replace />;
    }

    console.log('Authenticated, rendering protected content');
    return <Outlet />;
}