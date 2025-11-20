import { useState } from 'react';
import {
    Card,
    Typography,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    IconButton
} from '@mui/material';
import { Add, Person } from '@mui/icons-material';

export interface Friend {
    id: number;
    name: string;
    avatar?: string;
}

interface LobbyCardProps {
    friends: Friend[];
}

export default function LobbyCard({ friends }: LobbyCardProps) {
    const [lobbyPlayers, setLobbyPlayers] = useState<Friend[]>([
        { id: 1, name: 'HogCranker' }
    ]);

    const handleInviteFriend = (friend: Friend) => {
        if (!lobbyPlayers.find(p => p.id === friend.id)) {
            setLobbyPlayers([...lobbyPlayers, friend]);
        }
    };

    return (
        <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Lobby ({lobbyPlayers.length}/4)
            </Typography>

            <List>
                {lobbyPlayers.map((player) => (
                    <ListItem key={player.id} sx={{ px: 0 }}>
                        <ListItemAvatar>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                                <Person />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary={player.name} />
                    </ListItem>
                ))}
            </List>

            <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                Friends with this game:
            </Typography>

            <List>
                {friends.filter(f => !lobbyPlayers.find(p => p.id === f.id)).map((friend) => (
                    <ListItem
                        key={friend.id}
                        sx={{ px: 0 }}
                        secondaryAction={
                            <IconButton
                                edge="end"
                                onClick={() => handleInviteFriend(friend)}
                                sx={{
                                    bgcolor: 'secondary.main',
                                    color: 'primary.dark',
                                    '&:hover': { bgcolor: 'secondary.light' }
                                }}
                            >
                                <Add />
                            </IconButton>
                        }
                    >
                        <ListItemAvatar>
                            <Avatar sx={{ bgcolor: 'primary.light' }}>
                                <Person />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary={friend.name} />
                    </ListItem>
                ))}
            </List>
        </Card>
    );
}