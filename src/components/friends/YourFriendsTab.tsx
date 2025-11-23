import { useState } from 'react';
import {
    Box,
    TextField,
    InputAdornment,
    Typography,
    Card,
    Avatar,
    IconButton,
    Chip
} from '@mui/material';
import { Search, Person, PersonRemove } from '@mui/icons-material';
import type { Friend } from '../../model/Friend';

interface YourFriendsTabProps {
    friends: Friend[];
    onRemoveFriend: (friendId: number) => void;
}

export default function YourFriendsTab({ friends, onRemoveFriend }: YourFriendsTabProps) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredFriends = friends.filter(friend =>
        friend.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Box>
            <TextField
                fullWidth
                size="medium"
                placeholder="Search your friends..."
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

            {filteredFriends.length === 0 ? (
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
                        {friends.length === 0 ? 'No friends yet' : 'No friends found'}
                    </Typography>
                    <Typography
                        variant="body1"
                        color="text.secondary"
                    >
                        {friends.length === 0
                            ? 'Start adding friends to play together!'
                            : 'Try a different search term'}
                    </Typography>
                </Box>
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: 2
                    }}
                >
                    {filteredFriends.map((friend) => (
                        <Card
                            key={friend.id}
                            sx={{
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
                                src={friend.avatar}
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
                                    {friend.name}
                                </Typography>
                                <Chip
                                    label={friend.status || 'offline'}
                                    size="small"
                                    color={friend.status === 'online' ? 'success' : 'default'}
                                    sx={{ mt: 0.5 }}
                                />
                            </Box>

                            <IconButton
                                onClick={() => onRemoveFriend(friend.id)}
                                sx={{
                                    color: 'error.main',
                                    '&:hover': {
                                        bgcolor: 'rgba(244, 67, 54, 0.1)'
                                    }
                                }}
                            >
                                <PersonRemove />
                            </IconButton>
                        </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
}




