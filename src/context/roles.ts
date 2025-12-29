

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




