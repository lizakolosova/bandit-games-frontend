import { getApiClient } from "./api";
import type { GameDto, GameDetailsDto } from "../model/Game";

// We'll need to pass keycloak to these functions
export async function fetchGames(keycloak?: any): Promise<GameDto[]> {
    const client = getApiClient(keycloak);
    const resp = await client.get<GameDto[]>("/api/games");
    return resp.data;
}

export async function fetchGameById(id: string, keycloak?: any): Promise<GameDetailsDto> {
    const client = getApiClient(keycloak);
    const resp = await client.get<GameDetailsDto>(`/api/games/${id}`);
    return resp.data;
}

export async function filterGames(category?: string, keycloak?: any): Promise<GameDto[]> {
    const client = getApiClient(keycloak);
    const params = category ? { category } : {};
    const resp = await client.get<GameDto[]>("/api/games/filter", { params });
    return resp.data;
}