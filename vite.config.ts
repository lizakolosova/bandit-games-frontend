import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    define: {
        global: "globalThis"
    },
    server: {
        proxy: {
            "/api": {
                target: "http://localhost:8081/",
                changeOrigin: true,
                secure: false,
            },
            "/ws": {
                target: "http://localhost:8081/",
                ws: true,
                changeOrigin: true,
                secure: false,
            },
            "/chatbot": {
                target: "http://localhost:5000/",
                changeOrigin: true,
                secure: false,
            },
        },
    },
});