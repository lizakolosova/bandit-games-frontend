

export interface Friend {
    id: string;
    name: string;
    avatar?: string;
    status?: 'online' | 'offline' | 'away';
}

export interface User {
    id: string;
    name: string;
    avatar?: string;
    mutualFriends?: number;
}

export interface FriendRequest {
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    timestamp: string;
}

export interface FriendshipRequestDto {
    friendshipRequestId: string;
    senderId: string;
    senderUsername: string;
    senderPictureUrl: string;
    receiverId: string;
    status: string;
}
