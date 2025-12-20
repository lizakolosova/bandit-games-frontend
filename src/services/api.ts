import axios from "axios";
import type { AxiosInstance } from "axios";
import type Keycloak from "keycloak-js";

let keycloakInstance: Keycloak | null = null;

// Set keycloak instance (call this from app initialization)
export function setKeycloakInstance(keycloak: Keycloak) {
    keycloakInstance = keycloak;
}

export function getApiClient(): AxiosInstance {
    const BASE_URL = window.APP_CONFIG?.apiUrl ?? "http://localhost:9090";
    const token = keycloakInstance?.token;

    console.log('Creating API client:', {
        baseURL: BASE_URL,
        hasToken: !!token,
        hasKeycloakInstance: !!keycloakInstance
    });

    const client = axios.create({
        baseURL: BASE_URL,
        headers: {
            "Content-Type": "application/json",
        },
    });

    // Add request interceptor to always get fresh token
    client.interceptors.request.use(async (config) => {
        const currentToken = keycloakInstance?.token;
        if (currentToken && config.headers) {
            config.headers.Authorization = `Bearer ${currentToken}`;
            console.log('Adding auth header to request:', config.url);
        } else {
            console.warn('No token available for request:', config.url);
        }
        return config;
    });

    client.interceptors.response.use(
        (response) => response,
        (error) => {
            console.error('API Error:', {
                url: error.config?.url,
                status: error.response?.status,
                data: error.response?.data,
                message: error.message
            });
            return Promise.reject(error);
        }
    );

    return client;
}