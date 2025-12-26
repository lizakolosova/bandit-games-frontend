// src/config/gameUrls.ts
export function getGameUrl(gameName: string): string {
    const gameUrls = window.APP_CONFIG?.gameUrls;

    if (!gameUrls) {
        console.warn('APP_CONFIG.gameUrls not found, using defaults');
        return 'http://og-platform.localhost';
    }

    const urlMap: Record<string, string> = {
        'Chess': gameUrls.chess,
        'Tic-Tac-Toe': gameUrls.tictactoe,
    };

    return urlMap[gameName] || 'http://og-platform.localhost';
}