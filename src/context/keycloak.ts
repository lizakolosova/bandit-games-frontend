// src/context/keycloak.ts
import Keycloak from "keycloak-js";

// This will be set by main.tsx after initialization
let keycloakInstance: Keycloak | null = null;

export const setKeycloakInstance = (instance: Keycloak) => {
    console.log('🔐 Keycloak instance set in context');
    keycloakInstance = instance;
};

export const getKeycloakInstance = (): Keycloak => {
    if (!keycloakInstance) {
        throw new Error("Keycloak instance not initialized yet. Make sure main.tsx has loaded.");
    }
    return keycloakInstance;
};

// Simple default export that returns the instance
// This works with: import keycloak from "./context/keycloak"
export default {
    get tokenParsed() { return getKeycloakInstance().tokenParsed; },
    get authenticated() { return getKeycloakInstance().authenticated; },
    get token() { return getKeycloakInstance().token; },
    get refreshToken() { return getKeycloakInstance().refreshToken; },
    get idToken() { return getKeycloakInstance().idToken; },
    get subject() { return getKeycloakInstance().subject; },

    // Methods
    login: (options?: any) => getKeycloakInstance().login(options),
    logout: (options?: any) => getKeycloakInstance().logout(options),
    updateToken: (minValidity?: number) => getKeycloakInstance().updateToken(minValidity),

    // For any other property access
    getInstance: () => getKeycloakInstance()
};