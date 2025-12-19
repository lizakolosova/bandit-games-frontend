import { useState, useEffect, useRef } from 'react';
import { Box, TextField, InputAdornment, Typography, Card, Avatar, Button, CircularProgress } from '@mui/material';
import { Search, Person, PersonAdd } from '@mui/icons-material';
import type { User, Friend } from '../../model/Friend';

interface AddFriendTabProps {
    users: User[];
    currentFriends: Friend[];
    onSendRequest: (userId: string) => void;
    onSearch: (query: string) => void;
    loading?: boolean;
}

export default function AddFriendTab({ users, currentFriends, onSendRequest, onSearch, loading }: AddFriendTabProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [sentRequests, setSentRequests] = useState<string[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const debounceTimerRef = useRef<number | null>(null);

    // Debounce search with better state management
    useEffect(() => {
        if (debounceTimerRef.current) {
            window.clearTimeout(debounceTimerRef.current);
        }

        if (searchQuery.trim().length >= 2) {
            setIsSearching(true);
            debounceTimerRef.current = window.setTimeout(() => {
                onSearch(searchQuery);
                setIsSearching(false);
            }, 500);
        } else {
            setIsSearching(false);
            onSearch(''); // Clear results when query is too short
        }

        return () => {
            if (debounceTimerRef.current) {
                window.clearTimeout(debounceTimerRef.current);
            }
        };
    }, [searchQuery]);

    const friendIds = currentFriends.map(f => f.id);
    const availableUsers = users.filter(user => !friendIds.includes(user.id));

    const handleSendRequest = (userId: string) => {
        setSentRequests([...sentRequests, userId]);
        onSendRequest(userId);
    };

    const showLoading = isSearching || loading;
    const showEmptyState = searchQuery.trim().length < 2;
    const showNoResults = !showLoading && !showEmptyState && availableUsers.length === 0;
    const showResults = !showLoading && !showEmptyState && availableUsers.length > 0;

    return (
        <Box>
            <TextField
                fullWidth
                size="medium"
                placeholder="Search users by name (min 2 characters)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                    mb: 4,
                    maxWidth: 500,
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '25px',
                    }
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search />
                        </InputAdornment>
                    ),
                }}
            />

            {showLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {showEmptyState && (
                <Box sx={{ textAlign: 'center', mt: 8, p: 4 }}>
                    <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
                        Search for users
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Enter at least 2 characters to start searching
                    </Typography>
                </Box>
            )}

            {showNoResults && (
                <Box sx={{ textAlign: 'center', mt: 8, p: 4 }}>
                    <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
                        No users found
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Try searching for different usernames
                    </Typography>
                </Box>
            )}

            {showResults && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {availableUsers.map((user) => {
                        const requestSent = sentRequests.includes(user.id);

                        return (
                            <Card
                                key={user.id}
                                sx={{
                                    width: '85%',
                                    p: 2.5,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    transition: 'all 0.2s',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: 3
                                    }
                                }}
                            >
                                <Avatar
                                    src={user.avatar}
                                    sx={{
                                        width: 56,
                                        height: 56,
                                        bgcolor: 'primary.main'
                                    }}
                                >
                                    <Person />
                                </Avatar>

                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                        {user.name}
                                    </Typography>
                                    {user.mutualFriends !== undefined && user.mutualFriends > 0 && (
                                        <Typography variant="body2" color="text.secondary">
                                            {user.mutualFriends} mutual friend{user.mutualFriends !== 1 ? 's' : ''}
                                        </Typography>
                                    )}
                                </Box>

                                <Button
                                    variant="contained"
                                    color={requestSent ? 'primary' : 'secondary'}
                                    startIcon={<PersonAdd />}
                                    onClick={() => handleSendRequest(user.id)}
                                    disabled={requestSent}
                                    sx={{
                                        borderRadius: '20px',
                                        px: 2.5
                                    }}
                                >
                                    {requestSent ? 'Request Sent' : 'Add Friend'}
                                </Button>
                            </Card>
                        );
                    })}
                </Box>
            )}
        </Box>
    );
}