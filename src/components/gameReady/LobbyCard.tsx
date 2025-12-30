
import {
    Card,
    Typography,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Button,
    Box,
    Alert
} from '@mui/material';
import { Person, Check, Close } from '@mui/icons-material';
import { inviteFriendToGameRoom } from '../../services/gameRoomService';

export interface Friend {
    id: string;
    name: string;
    avatar?: string;
}

interface LobbyCardProps {
    friends: Friend[];
    gameRoomStatus: string;
    isHost: boolean;
    hostName: string;
    invitedPlayerName?: string;
    onAcceptInvitation?: () => void;
    onRejectInvitation?: () => void;
    onInviteFriend?: (friendId: string) => void;
    onPlayVsAI?: () => void;  // Add this
    gameRoomId?: string;
}

export default function LobbyCard({
                                      friends,
                                      gameRoomStatus,
                                      isHost,
                                      hostName,
                                      invitedPlayerName,
                                      onAcceptInvitation,
                                      onRejectInvitation,
                                      onInviteFriend,
                                      onPlayVsAI,  // Add this
                                      gameRoomId
                                  }: LobbyCardProps) {
    const isRoomFull = Boolean(invitedPlayerName);

    const handleInviteFriend = async (friendId: string) => {
        if (!gameRoomId) {
            console.error('[INVITE] No gameRoomId available');
            return;
        }

        console.log('[INVITE] Attempting to invite friend:', friendId);
        console.log('[INVITE] Game room ID:', gameRoomId);

        try {
            await inviteFriendToGameRoom(gameRoomId, friendId);
            console.log('[INVITE] ✅ Invitation sent successfully!');
            alert('Invitation sent!');
        } catch (error) {
            console.error('[INVITE] ❌ Failed to invite:', error);
            alert(`Failed to invite: ${error}`);
        }
    }


    return (
        <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Game Lobby
            </Typography>

            {/* Status Alert */}
            {gameRoomStatus === 'WAITING' && (
                <Alert severity="info" sx={{ mb: 2 }}>
                    {isRoomFull ? 'Waiting for player to accept...' : 'Waiting for players to join...'}
                </Alert>
            )}

            {gameRoomStatus === 'READY' && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    All players ready! Host can start the match.
                </Alert>
            )}

            {/* Current Players */}
            <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                Players:
            </Typography>
            <List>
                <ListItem sx={{ px: 0 }}>
                    <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                            <Person />
                        </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                        primary={`${hostName} (Host)`}
                        secondary="Ready"
                    />
                </ListItem>

                {invitedPlayerName && (
                    <ListItem sx={{ px: 0 }}>
                        <ListItemAvatar>
                            <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                <Person />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary={invitedPlayerName}
                            secondary={gameRoomStatus === 'READY' ? 'Ready' : 'Pending...'}
                        />
                    </ListItem>
                )}
            </List>

            {/* Play vs AI Button (for host when no player yet) */}
            {isHost && gameRoomStatus === 'WAITING' && !isRoomFull && onPlayVsAI && (
                <Box sx={{ mt: 2 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={onPlayVsAI}
                        fullWidth
                    >
                        🤖 Play vs AI
                    </Button>
                </Box>
            )}

            {/* Accept/Reject Buttons (for invited player) */}
            {!isHost && gameRoomStatus === 'WAITING' && onAcceptInvitation && onRejectInvitation && (
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <Button
                        variant="contained"
                        color="success"
                        startIcon={<Check />}
                        onClick={onAcceptInvitation}
                        fullWidth
                    >
                        Accept Invitation
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        startIcon={<Close />}
                        onClick={onRejectInvitation}
                        fullWidth
                    >
                        Decline
                    </Button>
                </Box>
            )}

            {/* Invite Friends (for host in open rooms) */}
            {isHost && gameRoomStatus === 'WAITING' && !isRoomFull && friends.length > 0 && (
                <>
                    <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>
                        Or invite a friend:
                    </Typography>
                    <List>
                        {friends.map((friend) => (
                            <ListItem
                                key={friend.id}
                                sx={{ px: 0 }}
                                secondaryAction={
                                    onInviteFriend && (
                                        <Button
                                            size="small"
                                            variant="contained"
                                            color="secondary"
                                            disabled={Boolean(invitedPlayerName)}
                                            onClick={() => handleInviteFriend(friend.id)}
                                        >
                                            Invite
                                        </Button>
                                    )
                                }
                            >
                                <ListItemAvatar>
                                    <Avatar src={friend.avatar}>
                                        <Person />
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText primary={friend.name} />
                            </ListItem>
                        ))}
                    </List>
                </>
            )}
        </Card>
    );
}