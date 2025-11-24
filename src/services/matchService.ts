// src/services/matchService.ts
import { getApiClient } from "./api";
import type { SoloMatchDto } from "../model/Game";

export async function createSoloMatch(gameId: string): Promise<SoloMatchDto> {
    const client = getApiClient();
    const resp = await client.post<SoloMatchDto>("/api/gameplay/matches/solo", { gameId });
    return resp.data;
}
