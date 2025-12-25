
import { getApiClient } from "./api";
import type { GameRoomDto } from "../model/GameRoom";

export async function createInstantGameRoom(gameId: string): Promise<GameRoomDto> {
    const client = getApiClient();

    const requestBody = {
        gameId: gameId,
        invitedPlayerId: null,
        gameRoomType: "OPEN"
    };

    const resp = await client.post<GameRoomDto>("/api/game-rooms", requestBody);
    return resp.data;
}

export async function finalizeRoom(gameRoomId: string): Promise<GameRoomDto> {
    const client = getApiClient();
    const resp = await client.post<GameRoomDto>(`/api/game-rooms/${gameRoomId}/finalize`);
    return resp.data;
}

export async function fetchGameRoomById(gameRoomId: string): Promise<GameRoomDto> {
    const client = getApiClient();
    const resp = await client.get<GameRoomDto>(`/api/game-rooms/${gameRoomId}`);
    return resp.data;
}

export async function inviteFriendToGameRoom( gameRoomId: string, friendId: string): Promise<void> {
    const client = getApiClient();
    await client.post(`/api/game-rooms/${gameRoomId}/invite`, {
        friendId
    });
}

/**
 * Creates a game room and invites a specific friend
 */
export async function createGameRoomWithFriend(
    gameId: string,
    friendId: string
): Promise<GameRoomDto> {
    const client = getApiClient();

    const requestBody = {
        gameId: gameId,
        invitedPlayerId: friendId,  // ← Invite specific friend
        gameRoomType: "CLOSED"  // ← CLOSED for friend-only
    };

    const resp = await client.post<GameRoomDto>("/api/game-rooms", requestBody);
    return resp.data;
}

/**
 * Creates an open game room (anyone can join)
 */
export async function createOpenGameRoom(gameId: string): Promise<GameRoomDto> {
    const client = getApiClient();

    const requestBody = {
        gameId: gameId,
        invitedPlayerId: null,
        gameRoomType: "OPEN"
    };

    const resp = await client.post<GameRoomDto>("/api/game-rooms", requestBody);
    return resp.data;
}

/**
 * Accept a game room invitation
 */
export async function acceptGameRoomInvitation(gameRoomId: string): Promise<void> {
    const client = getApiClient();
    await client.post(`/api/game-rooms/${gameRoomId}/accept`);
}

/**
 * Reject a game room invitation
 */
export async function rejectGameRoomInvitation(gameRoomId: string): Promise<void> {
    const client = getApiClient();
    await client.post(`/api/game-rooms/${gameRoomId}/reject`);
}



