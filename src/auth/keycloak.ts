import Keycloak from "keycloak-js";

export function createKeycloak(keycloakConfig: {
    url: string;
    realm: string;
    clientId: string;
}) {
    return new Keycloak({
        url: keycloakConfig.url,
        realm: keycloakConfig.realm,
        clientId: keycloakConfig.clientId,
    });
}
