
// THIS IS A TEMPORARY PLACE FOR THIS THING I SHOULD CHANGE IT LATER SO IF YOU ARE SEEING THIS MESSAGE I AM STUPID


import type Keycloak from "keycloak-js";

export function hasRole(
    keycloak: Keycloak | undefined,
    role: string,
    clientId = "frontend-app"
): boolean {
    if (!keycloak?.authenticated) return false;

    const token: any = keycloak.tokenParsed;
    const realmRoles: string[] = token?.realm_access?.roles ?? [];
    const clientRoles: string[] = token?.resource_access?.[clientId]?.roles ?? [];

    return realmRoles.includes(role) || clientRoles.includes(role);
}




