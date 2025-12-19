import axios from "axios";
import type { AxiosInstance } from "axios";
import keycloak from "../context/keycloak";

export function getApiClient(): AxiosInstance {
    // Use runtime config instead of build-time env var
    const BASE_URL = window.APP_CONFIG?.apiUrl ?? "http://localhost:9090";
    const token = keycloak?.token;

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
        if (currentToken) {
            config.headers.Authorization = `Bearer ${currentToken}`;
        }
        return config;
    });

    // Add response interceptor for better error handling
    client.interceptors.response.use(
        (response) => response,
        (error) => {
            console.error('API Error:', error.response?.data || error.message);
            return Promise.reject(error);
        }
    );

    return client;
}