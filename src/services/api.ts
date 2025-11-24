
import axios from "axios";
import type { AxiosInstance } from "axios";
import keycloak from "../context/keycloak";

const BASE_URL = import.meta.env.VITE_API_BASE ?? "http://localhost:8080";

export function getApiClient(): AxiosInstance {
    const token = keycloak?.token;

    const client = axios.create({
        baseURL: BASE_URL,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });

    return client;
}
