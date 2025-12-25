import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

import App from "./App";
import theme from "./themes/theme";
import { createKeycloak } from "./auth/keycloak";
import { AuthProvider } from "./auth/AuthContext";

const queryClient = new QueryClient();

fetch("/config.json")
    .then((response) => response.json())
    .then((config) => {
        window.APP_CONFIG = config;

        const keycloak = createKeycloak(config.keycloak);

        ReactDOM.createRoot(document.getElementById("root")!).render(
            <React.StrictMode>
                <AuthProvider keycloak={keycloak}>
                    <QueryClientProvider client={queryClient}>
                        <ThemeProvider theme={theme}>
                            <CssBaseline />
                            <BrowserRouter>
                                <App />
                            </BrowserRouter>
                        </ThemeProvider>
                    </QueryClientProvider>
                </AuthProvider>
            </React.StrictMode>
        );
    })
    .catch((error) => {
        console.error("Failed to load config:", error);
        document.getElementById("root")!.innerHTML =
            '<div style="padding: 20px; color: red;">Failed to load application configuration.</div>';
    });
