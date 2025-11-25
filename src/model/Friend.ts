

export interface Friend {
    id: number;
    name: string;
    avatar?: string;
    status?: 'online' | 'offline' | 'away';
}

export interface User {
    id: number;
    name: string;
    avatar?: string;
    mutualFriends?: number;
}

export interface FriendRequest {
    id: number;
    userId: number;
    userName: string;
    userAvatar?: string;
    timestamp: string;
}