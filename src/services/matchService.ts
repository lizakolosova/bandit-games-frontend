
import { getApiClient } from "./api";

import type { GameRoomDto, MatchDto } from "../model/GameRoom";

export async function startMatch(gameRoomId: string): Promise<MatchDto> {
    const client = getApiClient();
    const resp = await client.post<MatchDto>("/api/gameplay/matches/multyStart", {
        gameRoomId
    });
    return resp.data;
}

export async function createSoloMatch(gameId: string): Promise<GameRoomDto> {
    const client = getApiClient();
    const resp = await client.post<GameRoomDto>("/api/game-rooms/solo", { gameId });
    return resp.data;
}

export async function getLatestMatch(playerId: string): Promise<string> {
    const client = getApiClient();
    const resp = await client.get<string>(`/api/matches/${playerId}`);
    return resp.data;
}