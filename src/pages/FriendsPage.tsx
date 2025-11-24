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

// NOTE: Friend request endpoints not yet implemented in backend
// Using mock data for pending requests and available users for now
const mockPendingRequests: FriendRequest[] = [];
const mockUsers: User[] = [];

export default function FriendsPage() {
    const [activeTab, setActiveTab] = useState<'friends' | 'add' | 'pending'>('friends');
    const [friends, setFriends] = useState<Friend[]>([]);
    const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>(mockPendingRequests);
    const [allUsers] = useState<User[]>(mockUsers);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getFriends()
            .then((friendsData: FriendDto[]) => {
                // Map FriendDto to Friend interface
                const mappedFriends: Friend[] = friendsData.map(f => ({
                    id: parseInt(f.friendId) || 0, // Convert UUID - you may want a better approach
                    name: f.username,
                    avatar: f.pictureUrl,
                    status: 'offline' // Backend doesn't provide status yet
                }));
                setFriends(mappedFriends);
            })
            .catch((err) => {
                console.error("Failed to fetch friends:", err);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleRemoveFriend = (friendId: number) => {
        // TODO: Implement when backend endpoint is ready
        console.log('Remove friend not yet implemented:', friendId);
        setFriends(friends.filter(f => f.id !== friendId));
    };

    const handleSendRequest = (userId: number) => {
        // TODO: Implement when backend endpoint is ready
        console.log('Send friend request not yet implemented:', userId);
    };

    const handleAcceptRequest = (requestId: number) => {
        // TODO: Implement when backend endpoint is ready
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
        // TODO: Implement when backend endpoint is ready
        setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                    <Container maxWidth="xl" sx={{ mt: 4 }}>
                        <Typography variant="h6" color="text.secondary" sx={{ textAlign: "center" }}>
                            Loading friends...
                        </Typography>
                    </Container>
                </Box>
            </>
        );
    }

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