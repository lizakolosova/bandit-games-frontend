import { getApiClient } from "./api";
import type { GameDto, GameDetailsDto } from "../model/Game";

// Remove keycloak parameters - no longer needed
export async function fetchGames(): Promise<GameDto[]> {
    const client = getApiClient();
    const resp = await client.get<GameDto[]>("/games");
    return resp.data;
}

export async function fetchGameById(id: string): Promise<GameDetailsDto> {
    const client = getApiClient();
    const resp = await client.get<GameDetailsDto>(`/games/${id}`);
    return resp.data;
}

export async function filterGames(category?: string): Promise<GameDto[]> {
    const client = getApiClient();
    const params = category ? { category } : {};
    const resp = await client.get<GameDto[]>("/games/filter", { params });
    return resp.data;
}