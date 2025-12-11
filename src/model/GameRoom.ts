// Types matching your backend
export interface GameRoomDto {
    gameRoomId: string;
    gameId: string;
    hostPlayerId: string;
    invitedPlayerId: string | null;
    status: string;
    type: string;
}

export interface CreateGameRoomRequest {
    gameId: string;
    invitedPlayerId?: string | null;
    gameRoomType: 'OPEN' | 'CLOSED';
}

export interface MatchDto {
    matchId: string;
    gameId: string;
    status: string;
}

export interface InvitationNotification {
    recipientId: string;
    gameRoomId: string;
    hostPlayerId: string;
}