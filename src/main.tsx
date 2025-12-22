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
import { setKeycloakInstance } from "./services/api";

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

        // Store Keycloak instance for API client
        setKeycloakInstance(keycloak);

        // Optimized Keycloak initialization
        const keycloakProviderInitConfig = {
            // CHANGE THIS: 'check-sso' allows the page to load first
            onLoad: 'check-sso',
            // Mandatory for modern Keycloak (26+) behind Nginx
            checkLoginIframe: false,
            // Security best practice for public clients
            pkceMethod: 'S256',
            // Ensures Keycloak always knows exactly where to send the user back
            redirectUri: window.location.origin
        };

        ReactDOM.createRoot(document.getElementById("root")!).render(
            <React.StrictMode>
                <ReactKeycloakProvider
                    authClient={keycloak}
                    initOptions={keycloakProviderInitConfig}
                    onTokens={(tokens) => {
                        console.log('Keycloak tokens received:', {
                            token: tokens.token?.substring(0, 50),
                            refreshToken: !!tokens.refreshToken
                        });
                    }}
                    onEvent={(event, error) => {
                        console.log('Keycloak event:', event, error);
                    }}
                >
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
            '<div style="padding: 20px; color: red;">Failed to load configuration. Please check console.</div>';
    });