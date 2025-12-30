
export interface GameDto {
    id: string;
    name: string;
    rules?: string;
    pictureUrl?: string;
    category?: string;
    gameUrl?: string;
    averageMinutes?: number;
    approved?: boolean;
}

export interface GameDetailsDto {
    id: string;
    name: string;
    rules?: string;
    pictureUrl?: string;
    gameUrl?: string;
    category?: string;
    developedBy?: string;
    releaseDate?: string;
    averageMinutes?: number;
    achievements?: AchievementDto[];
    approved?: boolean;


}

export interface AchievementDto {
    id: string;
    name: string;
    description: string;
    howToUnlock?: string;
}

export interface GameLibraryDto {
    gameId: string;
    addedAt: string;
    lastPlayedAt?: string | null;
    totalPlaytimeMinutes: number;
    favourite: boolean;
    matchesPlayed: number;
    gamesWon: number;
    gamesLost: number;
    gamesDraw: number;
}

export interface LibraryGameDetailsDto {
    gameId: string;
    name: string;
    pictureUrl?: string;
    category?: string;
    achievementCount?: number;
    averageMinutes?: number;
    developedBy?: string;

    addedAt?: string;
    lastPlayedAt?: string;
    totalMinutes?: number;
    favourite?: boolean;

    matchesPlayed: number;
    gamesWon: number;
    gamesLost: number;
    gamesDraw: number;
    purchasedAt?: string | null;

    unlockedCount?: number;
    unlockedAchievements?: UnlockedAchievementDto[];
}

export interface UnlockedAchievementDto {
    achievementId: string;
    title: string;
    description: string;
    percentage: number;
    unlockedAt: string;
}

export interface PlayerDto {
    playerId: string;
    username: string;
    email: string;
    pictureUrl?: string;
    createdAt?: string;
}

export interface FriendDto {
    friendId: string;
    username: string;
    pictureUrl?: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    pictureUrl: string;
}

export interface SoloMatchDto {
    matchId: string;
    gameId: string;
    status: string;
}

// src/model/Game.ts

export interface AchievementDefinitionRequest {
    name: string;
    description: string;
}

export interface CreateGameRequest {
    name: string;
    rules: string;
    pictureUrl: string;
    gameUrl: string;
    category: string;
    developedBy: string;
    createdAt: string;        // "YYYY-MM-DD" for LocalDate
    averageMinutes: number;
    achievements: AchievementDefinitionRequest[];
}


export interface MatchHistoryDto {
    matchId: string;
    gameId: string;
    players: string[]; // player UUIDs
    status: string;    // e.g. "FINISHED", "IN_PROGRESS" depending on your enum
    startedAt?: string | null;
    finishedAt?: string | null;
    winnerPlayerId?: string | null;
}






