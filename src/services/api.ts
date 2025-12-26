import axios from "axios";
import type { AxiosInstance } from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE ?? "http://localhost:8081";

export function getApiClient(token?: string): AxiosInstance {
    return axios.create({
        baseURL: BASE_URL,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });
}