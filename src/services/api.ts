import axios from "axios";
import type { AxiosInstance } from "axios";
import type Keycloak from "keycloak-js";

export function getApiClient(keycloak?: Keycloak): AxiosInstance {
    // Use runtime config instead of build-time env var
    const BASE_URL = window.APP_CONFIG?.apiUrl ?? "http://localhost:9090";
    const token = keycloak?.token;

    console.log('Creating API client:', {
        baseURL: BASE_URL,
        hasToken: !!token,
        token: token?.substring(0, 50)
    });

    const client = axios.create({
        baseURL: BASE_URL,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });

    // Add request interceptor to refresh token if needed
    client.interceptors.request.use(async (config) => {
        // Get fresh token in case it was refreshed
        const currentToken = keycloak?.token;
        if (currentToken && config.headers) {
            config.headers.Authorization = `Bearer ${currentToken}`;
        }
        console.log('Making request to:', config.url, 'with auth:', !!config.headers?.Authorization);
        return config;
    });

    // Add response interceptor for better error handling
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