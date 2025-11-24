// src/services/playerService.ts
import { getApiClient } from "./api";
import type { GameLibraryDto, LibraryGameDetailsDto, PlayerDto, FriendDto } from "../model/Game";

export async function registerCurrentPlayer(): Promise<PlayerDto> {
    const client = getApiClient();
    const resp = await client.post<PlayerDto>("/api/players/register", {}); // body is ignored server-side
    return resp.data;
}

export async function getLibrary(): Promise<GameLibraryDto[]> {
    const client = getApiClient();
    const resp = await client.get<GameLibraryDto[]>("/api/players/library");
    return resp.data;
}

export async function addGameToLibrary(gameId: string): Promise<void> {
    const client = getApiClient();
    await client.post("/api/players/library", { gameId });
}

export async function getLibraryGame(gameId: string): Promise<LibraryGameDetailsDto> {
    const client = getApiClient();
    const resp = await client.get<LibraryGameDetailsDto>(`/api/players/library/${gameId}`);
    return resp.data;
}

export async function getFriends(): Promise<FriendDto[]> {
    const client = getApiClient();
    const resp = await client.get<FriendDto[]>("/api/players/friends");
    return resp.data;
}

/**
 * Add/accept/decline friend endpoints are not implemented on backend yet.
 * When they exist, add functions here:
 *
 * export async function addFriend(userId: string) { ... }
 * export async function getPendingRequests() { ... }
 */
