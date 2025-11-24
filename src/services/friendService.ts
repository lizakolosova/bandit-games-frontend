
import type { Friend, User, FriendRequest } from '../model/Friend';

// Mock data - replace with actual backend calls
const mockFriends: Friend[] = [
    { id: 2, name: 'Player123', status: 'online' },
    { id: 3, name: 'GameMaster', status: 'offline' },
    { id: 4, name: 'ProGamer99', status: 'online' },
    { id: 5, name: 'StrategyKing', status: 'away' },
    { id: 6, name: 'PuzzleQueen', status: 'online' }
];

const mockPendingRequests: FriendRequest[] = [
    { id: 101, userId: 7, userName: 'NewPlayer2024', timestamp: '2 hours ago' },
    { id: 102, userId: 8, userName: 'ChessChampion', timestamp: '1 day ago' }
];

const mockUsers: User[] = [
    { id: 7, name: 'NewPlayer2024', mutualFriends: 2 },
    { id: 8, name: 'ChessChampion', mutualFriends: 1 },
    { id: 9, name: 'BoardGameFan', mutualFriends: 0 },
    { id: 10, name: 'RetroGamer88', mutualFriends: 3 },
    { id: 11, name: 'CompetitivePlayer', mutualFriends: 1 },
    { id: 12, name: 'CasualGamer123', mutualFriends: 0 },
    { id: 13, name: 'TournamentPro', mutualFriends: 4 },
    { id: 14, name: 'FriendlyPlayer', mutualFriends: 2 }
];

export async function fetchFriends(): Promise<Friend[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockFriends), 300);
    });
}

export async function fetchPendingRequests(): Promise<FriendRequest[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockPendingRequests), 300);
    });
}

export async function fetchUsers(): Promise<User[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockUsers), 300);
    });
}

export async function removeFriend(friendId: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Removing friend:', friendId);
            resolve();
        }, 300);
    });
}

export async function sendFriendRequest(userId: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Sending friend request to:', userId);
            resolve();
        }, 300);
    });
}

export async function acceptFriendRequest(requestId: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Accepting friend request:', requestId);
            resolve();
        }, 300);
    });
}

export async function declineFriendRequest(requestId: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Declining friend request:', requestId);
            resolve();
        }, 300);
    });
}
