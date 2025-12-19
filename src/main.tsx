import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ReactKeycloakProvider } from "@react-keycloak/web";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Keycloak from 'keycloak-js';

import App from "./App";
import theme from "./themes/theme";

const queryClient = new QueryClient();

// Load config.json at startup
fetch('/config.json')
    .then(response => response.json())
    .then(config => {
        console.log('Loaded config:', config);

        // Create Keycloak instance with runtime config
        const keycloak = new Keycloak({
            url: config.keycloak.url,
            realm: config.keycloak.realm,
            clientId: config.keycloak.clientId
        });

        // Store config globally
        window.APP_CONFIG = config;

        ReactDOM.createRoot(document.getElementById("root")!).render(
            <React.StrictMode>
                <ReactKeycloakProvider authClient={keycloak}>
                    <QueryClientProvider client={queryClient}>
                        <ThemeProvider theme={theme}>
                            <CssBaseline />
                            <BrowserRouter>
                                <App />
                            </BrowserRouter>
                        </ThemeProvider>
                    </QueryClientProvider>
                </ReactKeycloakProvider>
            </React.StrictMode>
        );
    })
    .catch(error => {
        console.error('Failed to load config:', error);
        document.getElementById('root')!.innerHTML =
            '<div style="padding: 20px; color: red;">Failed to load application configuration. Please check console.</div>';
    });