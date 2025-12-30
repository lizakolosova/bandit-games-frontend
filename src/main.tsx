import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Keycloak from 'keycloak-js';

import App from "./App";
import theme from "./themes/theme";
import { setKeycloakInstance as setApiKeycloak } from "./services/api";
import { setKeycloakInstance } from "./context/keycloak";
// IMPORT YOUR CUSTOM PROVIDER
import { AuthProvider } from "./auth/AuthContext.tsx";

const queryClient = new QueryClient();

fetch('/config.json')
    .then(response => response.json())
    .then(config => {
        const keycloak = new Keycloak({
            url: config.keycloak.url,
            realm: config.keycloak.realm,
            clientId: config.keycloak.clientId
        });

        window.APP_CONFIG = config;
        setApiKeycloak(keycloak);
        setKeycloakInstance(keycloak);

        ReactDOM.createRoot(document.getElementById("root")!).render(
            <QueryClientProvider client={queryClient}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    {/* Wrap everything in YOUR custom AuthProvider.
                        This allows App.tsx to use the useAuth() hook.
                    */}
                    <AuthProvider keycloak={keycloak}>
                        <BrowserRouter>
                            <App />
                        </BrowserRouter>
                    </AuthProvider>
                </ThemeProvider>
            </QueryClientProvider>
        );
    })
    .catch(error => {
        console.error('Failed to load config:', error);
    });