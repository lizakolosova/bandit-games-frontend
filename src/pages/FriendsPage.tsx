import { useState, useEffect } from 'react';
import { Container, Box, Typography } from '@mui/material';
import Navbar from '../components/shared/Navbar';
import FriendsSidebar from '../components/friends/FriendsSidebar';
import YourFriendsTab from '../components/friends/YourFriendsTab';
import AddFriendTab from '../components/friends/AddFriendTab';
import PendingRequestsTab from '../components/friends/PendingRequestsTab';
import { getFriends } from '../services/playerService';
import type { Friend, FriendRequest, User } from '../model/Friend';
import type { FriendDto } from '../model/Game';

export default function FriendsPage() {
    const [activeTab, setActiveTab] = useState<'friends' | 'add' | 'pending'>('friends');
    const [friends, setFriends] = useState<Friend[]>([]);
    const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>([]);
    const [allUsers, setAllUsers] = useState<User[]>([]);

    useEffect(() => {
        // Fetch friends from backend
        getFriends().then(backendFriends => {
            // Map backend FriendDto to frontend Friend model
            const mappedFriends: Friend[] = backendFriends.map((f: FriendDto) => ({
                id: parseInt(f.friendId), // Convert string ID to number for frontend
                name: f.username,
                avatar: f.pictureUrl,
                status: 'offline' as const // Backend doesn't provide status yet - needed for later
            }));
            setFriends(mappedFriends);
        });

        // TODO: Backend endpoints not implemented yet - needed for later
        // Pending requests endpoint needed
        setPendingRequests([]);

        // TODO: Backend endpoints not implemented yet - needed for later
        // All users/search endpoint needed for Add Friend functionality
        setAllUsers([]);
    }, []);

    const handleRemoveFriend = (friendId: number) => {
        // TODO: Backend endpoint not implemented yet - needed for later
        // Remove friend API call needed
        setFriends(friends.filter(f => f.id !== friendId));
    };

    const handleSendRequest = (userId: number) => {
        // TODO: Backend endpoint not implemented yet - needed for later
        // Add friend request API call needed
        console.log('Sending friend request to user:', userId);
    };

    const handleAcceptRequest = (requestId: number) => {
        // TODO: Backend endpoint not implemented yet - needed for later
        // Accept friend request API call needed
        const request = pendingRequests.find(r => r.id === requestId);
        if (request) {
            setFriends([...friends, {
                id: request.userId,
                name: request.userName,
                avatar: request.userAvatar,
                status: 'online'
            }]);
            setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
        }
    };

    const handleDeclineRequest = (requestId: number) => {
        // TODO: Backend endpoint not implemented yet - needed for later
        // Decline friend request API call needed
        setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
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