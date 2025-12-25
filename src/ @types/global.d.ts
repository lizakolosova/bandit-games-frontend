export {};

declare global {
    interface AppConfig {
        keycloak: {
            url: string;
            realm: string;
            clientId: string;
        };
        apiUrl: string;
    }

    interface Window {
        APP_CONFIG: AppConfig;
    }
}