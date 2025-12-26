
import { getApiClient } from "./api";
import type { GameDto, GameDetailsDto, CreateGameRequest } from "../model/Game";


export async function fetchGames(): Promise<GameDto[]> {
    const client = getApiClient();
    const resp = await client.get<GameDto[]>("/api/games");
    return resp.data;
}

export async function fetchGameById(id: string): Promise<GameDetailsDto> {
    const client = getApiClient();
    const resp = await client.get<GameDetailsDto>(`/api/games/${id}`);
    return resp.data;
}

export async function filterGames(category?: string): Promise<GameDto[]> {
    const client = getApiClient();
    const params = category ? { category } : {};
    const resp = await client.get<GameDto[]>("/api/games/filter", { params });
    return resp.data;
}


export async function createGame(request: CreateGameRequest): Promise<GameDto> {
    const client = getApiClient();
    const resp = await client.post<GameDto>("/api/games", request);
    return resp.data;
}

export async function approveGame(gameId: string): Promise<void> {
    const client = getApiClient();
    await client.post(`/api/games/${gameId}/approve`);
}

