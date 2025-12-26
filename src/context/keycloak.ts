// src/context/keycloak.ts
import Keycloak from "keycloak-js";

// Wait for config or use fallback
const config = window.APP_CONFIG?.keycloak || {
    url: "http://og-platform.localhost/auth",
    realm: "og",
    clientId: "kdg-frontend"
};

const keycloak = new Keycloak({
    url: config.url,
    realm: config.realm,
    clientId: config.clientId
});

export default keycloak;