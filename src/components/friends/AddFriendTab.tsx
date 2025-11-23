import { useState } from 'react';
import {
    Box,
    TextField,
    InputAdornment,
    Typography,
    Card,
    Avatar,
    Button
} from '@mui/material';
import { Search, Person, PersonAdd } from '@mui/icons-material';
import type { User, Friend } from '../../model/Friend';

interface AddFriendTabProps {
    users: User[];
    currentFriends: Friend[];
    onSendRequest: (userId: number) => void;
}

export default function AddFriendTab({ users, currentFriends, onSendRequest }: AddFriendTabProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [sentRequests, setSentRequests] = useState<number[]>([]);

    const friendIds = currentFriends.map(f => f.id);

    const availableUsers = users.filter(user =>
        !friendIds.includes(user.id) &&
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSendRequest = (userId: number) => {
        setSentRequests([...sentRequests, userId]);
        onSendRequest(userId);
    };

    return (
        <Box>
            <TextField
                fullWidth
                size="medium"
                placeholder="Search users by name..."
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

            {availableUsers.length === 0 ? (
                <Box
                    sx={{
                        textAlign: 'center',
                        mt: 8,
                        p: 4
                    }}
                >
                    <Typography
                        variant="h5"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                    >
                        No users found
                    </Typography>
                    <Typography
                        variant="body1"
                        color="text.secondary"
                    >
                        Try searching for different usernames
                    </Typography>
                </Box>
            ) : (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2
                    }}
                >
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




