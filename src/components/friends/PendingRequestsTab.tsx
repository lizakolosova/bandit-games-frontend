import {
    Box,
    Typography,
    Card,
    Avatar,
    Button
} from '@mui/material';
import { Person, Check, Close } from '@mui/icons-material';
import type { FriendRequest } from '../../model/Friend';

interface PendingRequestsTabProps {
    requests: FriendRequest[];
    onAccept: (requestId: number) => void;
    onDecline: (requestId: number) => void;
}

export default function PendingRequestsTab({ requests, onAccept, onDecline }: PendingRequestsTabProps) {
    return (
        <Box>
            {requests.length === 0 ? (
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
                        No pending requests
                    </Typography>
                    <Typography
                        variant="body1"
                        color="text.secondary"
                    >
                        You're all caught up!
                    </Typography>
                </Box>
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                        gap: 2
                    }}
                >
                    {requests.map((request) => (
                        <Card
                            key={request.id}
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
                                src={request.userAvatar}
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
                                    {request.userName}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {request.timestamp}
                                </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Button
                                    variant="contained"
                                    color="success"
                                    size="small"
                                    onClick={() => onAccept(request.id)}
                                    sx={{
                                        minWidth: 40,
                                        borderRadius: '50%',
                                        p: 1
                                    }}
                                >
                                    <Check />
                                </Button>
                                <Button
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    onClick={() => onDecline(request.id)}
                                    sx={{
                                        minWidth: 40,
                                        borderRadius: '50%',
                                        p: 1
                                    }}
                                >
                                    <Close />
                                </Button>
                            </Box>
                        </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
}





