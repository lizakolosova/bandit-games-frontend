// src/config/keycloak-config.ts
import Keycloak, {type KeycloakConfig } from "keycloak-js";

const keycloakConfig: KeycloakConfig = {
    url: "http://localhost:8180",
    realm: "og",
    clientId: "kdg-frontend"
};

export const initKeycloak = (): Keycloak => {
    console.log('🔐 Initializing Keycloak...');
    return new Keycloak(keycloakConfig);
};