import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ReactKeycloakProvider } from "@react-keycloak/web";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { ChakraProvider } from '@chakra-ui/react'

import App from "./App";
import keycloak from "./context/keycloak";
import theme from "./themes/theme";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <ReactKeycloakProvider authClient={keycloak}>
            <QueryClientProvider client={queryClient}>
                <ChakraProvider>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                        <BrowserRouter>
                            <App />
                        </BrowserRouter>
                </ThemeProvider>
                </ChakraProvider>
            </QueryClientProvider>
        </ReactKeycloakProvider>
    </React.StrictMode>
);
