
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://localhost:8180",
    realm: "og-realm",
    clientId: "player-service"
});

export default keycloak;


