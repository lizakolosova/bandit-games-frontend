import { createContext, useContext, useEffect, useState } from "react";
import Keycloak from "keycloak-js";

type AuthContextType = {
    keycloak: Keycloak;
    isAuthenticated: boolean;
    isInitialized: boolean;
};


const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
    keycloak: Keycloak;
    children: React.ReactNode;
};

export function AuthProvider({ keycloak, children }: AuthProviderProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        keycloak
            // Removing onLoad stops the auto-redirect/check on page load
            .init({ checkLoginIframe: false })
            .then(() => {
                // Manual authenticated check
                setIsAuthenticated(keycloak.authenticated || false);
                setIsInitialized(true);
            })
            .catch(() => {
                setIsAuthenticated(false);
                setIsInitialized(true);
            });
    }, [keycloak]);


    return (
        <AuthContext.Provider
            value={{ keycloak, isAuthenticated, isInitialized }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return ctx;
}
