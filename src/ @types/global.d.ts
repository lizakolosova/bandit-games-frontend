export {};

declare global {
    interface AppConfig {
        keycloak: {
            url: string;
            realm: string;
            clientId: string;
        };
        apiUrl: string;
        wsUrl: string;        // WebSocket URL
        gameUrls: {           //  game URLs
            chess: string;
            tictactoe: string;
        };
    }

    interface Window {
        APP_CONFIG: AppConfig;
    }
}