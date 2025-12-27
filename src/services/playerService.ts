
import { getApiClient } from "./api";
import type { GameLibraryDto, LibraryGameDetailsDto, PlayerDto, FriendDto, RegisterRequest, MatchHistoryDto  } from "../model/Game";
import type { FriendshipRequestDto } from "../model/Friend.ts"


export async function registerUser(request: RegisterRequest): Promise<PlayerDto> {
    const client = getApiClient();
    const resp = await client.post<PlayerDto>("/api/players/register", request)
    return resp.data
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

export async function getPendingFriendRequests(): Promise<FriendshipRequestDto[]> {
    const client = getApiClient();
    const resp = await client.get<FriendshipRequestDto[]>("/api/players/friends/requests/pending");
    return resp.data;
}

// Send friend request
export async function sendFriendRequest(receiverId: string): Promise<void> {
    const client = getApiClient();
    await client.post('/api/players/friends/requests', { receiverId });
}

// Accept friend request
export async function acceptFriendRequest(requestId: string): Promise<void> {
    const client = getApiClient();
    await client.post('/api/friendship-requests/accept', {
        friendshipRequestId: requestId
    });
}

// Decline friend request
export async function declineFriendRequest(requestId: string): Promise<void> {
    const client = getApiClient();
    await client.post('/api/friendship-requests/reject', {
        friendshipRequestId: requestId
    });
}

export async function searchPlayers(query?: string): Promise<PlayerDto[]> {
    const client = getApiClient();
    const resp = await client.get<PlayerDto[]>('/api/players/search', {
        params: { q: query }
    });
    return resp.data;
}

export async function removeFriend(friendId: string): Promise<void> {
    const client = getApiClient();
    await client.delete(`/api/players/friends/${friendId}`);
}

export async function getPlayerGameLibraryDetails(playerId: string, gameId: string): Promise<LibraryGameDetailsDto> {
    const client = getApiClient();
    const resp = await client.get<LibraryGameDetailsDto>(`/api/players/${playerId}/library/${gameId}`);
    return resp.data;
}

export async function getMatchHistory(playerId: string): Promise<MatchHistoryDto[]> {
    const client = getApiClient();
    const resp = await client.get<MatchHistoryDto[]>(`/api/matches/player/${playerId}`);
    return resp.data;
}




