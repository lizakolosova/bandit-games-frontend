import { useState, useEffect } from 'react';
import { Container, Box, Typography } from '@mui/material';
import Navbar from '../components/shared/Navbar';
import FriendsSidebar from '../components/friends/FriendsSidebar';
import YourFriendsTab from '../components/friends/YourFriendsTab';
import AddFriendTab from '../components/friends/AddFriendTab';
import PendingRequestsTab from '../components/friends/PendingRequestsTab';
import { fetchFriends, fetchPendingRequests, fetchUsers } from '../services/friendService';
import type { Friend, FriendRequest, User } from '../model/Friend';

export default function FriendsPage() {
    const [activeTab, setActiveTab] = useState<'friends' | 'add' | 'pending'>('friends');
    const [friends, setFriends] = useState<Friend[]>([]);
    const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>([]);
    const [allUsers, setAllUsers] = useState<User[]>([]);

    useEffect(() => {
        fetchFriends().then(setFriends);
        fetchPendingRequests().then(setPendingRequests);
        fetchUsers().then(setAllUsers);
    }, []);

    const handleRemoveFriend = (friendId: number) => {
        setFriends(friends.filter(f => f.id !== friendId));
    };

    const handleSendRequest = (userId: number) => {
        // In real app, send to backend
        console.log('Sending friend request to user:', userId);
    };

    const handleAcceptRequest = (requestId: number) => {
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