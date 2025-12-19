import { useState, useEffect } from 'react';
import { Container, Box, Typography } from '@mui/material';
import Navbar from '../components/shared/Navbar';
import FriendsSidebar from '../components/friends/FriendsSidebar';
import YourFriendsTab from '../components/friends/YourFriendsTab';
import AddFriendTab from '../components/friends/AddFriendTab';
import PendingRequestsTab from '../components/friends/PendingRequestsTab';
import {
    getFriends,
    getPendingFriendRequests,
    searchPlayers,
    sendFriendRequest,
    acceptFriendRequest,
    declineFriendRequest,
    removeFriend
} from '../services/playerService';
import type { Friend, FriendRequest, User } from '../model/Friend';
import type { FriendDto, PlayerDto } from '../model/Game';
import type { FriendshipRequestDto } from '../model/Friend';

export default function FriendsPage() {
    const [activeTab, setActiveTab] = useState<'friends' | 'add' | 'pending'>('friends');
    const [friends, setFriends] = useState<Friend[]>([]);
    const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>([]);
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    // Load friends and pending requests on mount
    useEffect(() => {
        loadFriends();
        loadPendingRequests();
    }, []);

    const loadFriends = async () => {
        try {
            const backendFriends = await getFriends();
            const mappedFriends: Friend[] = backendFriends.map((f: FriendDto) => ({
                id: f.friendId,
                name: f.username,
                avatar: f.pictureUrl,
                status: 'offline' as const
            }));
            setFriends(mappedFriends);
        } catch (error) {
            console.error('Failed to load friends:', error);
        }
    };

    const loadPendingRequests = async () => {
        try {
            const backendRequests = await getPendingFriendRequests();
            const mappedRequests: FriendRequest[] = backendRequests.map((r: FriendshipRequestDto) => ({
                id: r.friendshipRequestId,
                userId: r.senderId,
                userName: r.senderUsername,
                userAvatar: r.senderPictureUrl,
                timestamp: 'Just now'
            }));
            setPendingRequests(mappedRequests);
        } catch (error) {
            console.error('Failed to load pending requests:', error);
        }
    };

    const handleSearchUsers = async (query: string) => {
        try {
            setLoading(true);
            const players = await searchPlayers(query);
            const mappedUsers: User[] = players.map((p: PlayerDto) => ({
                id: p.playerId,
                name: p.username,
                avatar: p.pictureUrl,
                mutualFriends: 0
            }));
            setAllUsers(mappedUsers);
        } catch (error) {
            console.error('Failed to search users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFriend = async (friendId: string) => {
        try {
            await removeFriend(friendId);
            setFriends(friends.filter(f => f.id !== friendId));
        } catch (error) {
            console.error('Failed to remove friend:', error);
        }
    };

    const handleSendRequest = async (userId: string) => {
        try {
            await sendFriendRequest(userId);
            console.log('Friend request sent to user:', userId);
        } catch (error) {
            console.error('Failed to send friend request:', error);
        }
    };

    const handleAcceptRequest = async (requestId: string) => {
        try {
            await acceptFriendRequest(requestId);
            // Reload both friends and pending requests
            await loadFriends();
            await loadPendingRequests();
        } catch (error) {
            console.error('Failed to accept friend request:', error);
        }
    };

    const handleDeclineRequest = async (requestId: string) => {
        try {
            await declineFriendRequest(requestId);
            setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
        } catch (error) {
            console.error('Failed to decline friend request:', error);
        }
    };

    return (
        <>
            <Navbar />

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <FriendsSidebar
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    pendingRequestsCount={pendingRequests.length}
                />

                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Container maxWidth="xl">
                        <Typography
                            variant="h4"
                            sx={{
                                mb: 4,
                                fontWeight: 'bold',
                                color: 'text.primary'
                            }}
                        >
                            {activeTab === 'friends' && 'Your Friends'}
                            {activeTab === 'add' && 'Add Friends'}
                            {activeTab === 'pending' && 'Pending Requests'}
                        </Typography>

                        {activeTab === 'friends' && (
                            <YourFriendsTab
                                friends={friends}
                                onRemoveFriend={handleRemoveFriend}
                            />
                        )}

                        {activeTab === 'add' && (
                            <AddFriendTab
                                users={allUsers}
                                currentFriends={friends}
                                onSendRequest={handleSendRequest}
                                onSearch={handleSearchUsers}
                                loading={loading}
                            />
                        )}

                        {activeTab === 'pending' && (
                            <PendingRequestsTab
                                requests={pendingRequests}
                                onAccept={handleAcceptRequest}
                                onDecline={handleDeclineRequest}
                            />
                        )}
                    </Container>
                </Box>
            </Box>
        </>
    );
}