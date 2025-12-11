
import { getApiClient } from "./api";


export async function getLatestMatch(playerId: string): Promise<string> {
    const client = getApiClient();
    const resp = await client.get<string>(`/api/matches/${playerId}`);
    return resp.data;
}

