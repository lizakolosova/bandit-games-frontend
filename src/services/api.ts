import axios from "axios";
import type { AxiosInstance } from "axios";
import type Keycloak from "keycloak-js";

let keycloakInstance: Keycloak | null = null;

/**
 * Set the global Keycloak instance.
 * This must be called in the main entry point (main.tsx) after Keycloak init.
 */
export function setKeycloakInstance(keycloak: Keycloak) {
    keycloakInstance = keycloak;
}

/**
 * Creates and returns an Axios instance configured for the Nginx proxy.
 */

export function getPublicApiClient(): AxiosInstance {
    const client = axios.create({
        baseURL: "/api",
        headers: {
            "Content-Type": "application/json",
        },
    });

    // No auth interceptor for public endpoints
    return client;
}

export function getApiClient(): AxiosInstance {
    // FIX: Using a relative path "/api" ensures Nginx picks up the request
    // without doubling the prefix or needing hardcoded localhost URLs.
    const BASE_URL = "/api";

    const client = axios.create({
        baseURL: BASE_URL,
        headers: {
            "Content-Type": "application/json",
        },
    });

    // Request Interceptor: Injects the JWT token into every outgoing call.
    client.interceptors.request.use(async (config) => {
        const token = keycloakInstance?.token;

        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            // If this triggers, it means the user is on a protected route
            // but the Keycloak session hasn't loaded yet.
            console.warn('No token available for request to:', config.url);
        }
        return config;
    }, (error) => {
        return Promise.reject(error);
    });

    // Response Interceptor: Standardized error logging for debugging.
    client.interceptors.response.use(
        (response) => response,
        (error) => {
            console.error('API Error:', {
                url: error.config?.url,
                status: error.response?.status, // Look for 401 here
                data: error.response?.data,
                message: error.message
            });
            return Promise.reject(error);
        }
    );

    return client;
}