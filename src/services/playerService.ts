import { getApiClient } from "./api";
import { getPublicApiClient } from "./api";
import type { GameLibraryDto, LibraryGameDetailsDto, PlayerDto, FriendDto, RegisterRequest, MatchHistoryDto  } from "../model/Game";
import type { FriendshipRequestDto } from "../model/Friend.ts"


export async function registerUser(request: RegisterRequest): Promise<PlayerDto> {
    const client = getPublicApiClient(); // Use public client
    const resp = await client.post<PlayerDto>("/players/register", request)
    return resp.data
}

export async function getLibrary(): Promise<GameLibraryDto[]> {
    const client = getApiClient();
    const resp = await client.get<GameLibraryDto[]>("/players/library");
    return resp.data;
}

export async function addGameToLibrary(gameId: string): Promise<void> {
    const client = getApiClient();
    await client.post("/players/library", { gameId });
}

export async function getLibraryGame(gameId: string): Promise<LibraryGameDetailsDto> {
    const client = getApiClient();
    const resp = await client.get<LibraryGameDetailsDto>(`/players/library/${gameId}`);
    return resp.data;
}

export async function getFriends(): Promise<FriendDto[]> {
    const client = getApiClient();
    const resp = await client.get<FriendDto[]>("/players/friends");
    return resp.data;
}

export async function getPendingFriendRequests(): Promise<FriendshipRequestDto[]> {
    const client = getApiClient();
    const resp = await client.get<FriendshipRequestDto[]>("/players/friends/requests/pending");
    return resp.data;
}

// Send friend request
export async function sendFriendRequest(receiverId: string): Promise<void> {
    const client = getApiClient();
    await client.post('/players/friends/requests', { receiverId });
}

// Accept friend request
export async function acceptFriendRequest(requestId: string): Promise<void> {
    const client = getApiClient();
    await client.post('/friendship-requests/accept', {
        friendshipRequestId: requestId
    });
}

// Decline friend request
export async function declineFriendRequest(requestId: string): Promise<void> {
    const client = getApiClient();
    await client.post('/friendship-requests/reject', {
        friendshipRequestId: requestId
    });
}

export async function searchPlayers(query?: string): Promise<PlayerDto[]> {
    const client = getApiClient();
    const resp = await client.get<PlayerDto[]>('/players/search', {
        params: { q: query }
    });
    return resp.data;
}

export async function removeFriend(friendId: string): Promise<void> {
    const client = getApiClient();
    await client.delete(`/players/friends/${friendId}`);
}

export async function getPlayerGameLibraryDetails(playerId: string, gameId: string): Promise<LibraryGameDetailsDto> {
    const client = getApiClient();
    const resp = await client.get<LibraryGameDetailsDto>(`/players/${playerId}/library/${gameId}`);
    return resp.data;
}

export async function getMatchHistory(playerId: string): Promise<MatchHistoryDto[]> {
    const client = getApiClient();
    const resp = await client.get<MatchHistoryDto[]>(`/matches/player/${playerId}`);
    return resp.data;
}




