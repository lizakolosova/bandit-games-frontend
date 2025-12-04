import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Card,
    CardMedia,
    Typography,
    Box,
    Button,
    Fade
} from '@mui/material';
import { PlayArrow } from "@mui/icons-material";
import type { GameDto } from "../../model/Game";

interface LibraryCardProps {
    game: GameDto & {
        favourite?: boolean;
        lastPlayedAt?: string;
        totalPlaytimeMinutes?: number;
        addedAt?: string;
    };
}

// Helper function to format playtime
function formatPlaytime(minutes?: number): string {
    if (!minutes) return '0h 0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
}

// Helper function to format last played date
function formatLastPlayed(dateString?: string): string {
    if (!dateString) return 'Never';

    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return date.toLocaleDateString();
}

export default function LibraryCard({ game }: LibraryCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Main Game Card */}
            <Card
                sx={{
                    width: 280,
                    height: 350,
                    position: "relative",
                    borderRadius: 2,
                    boxShadow: 2,
                    overflow: "hidden",
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                        boxShadow: 6,
                        transform: 'scale(1.03)',
                    }
                }}
                onClick={() => navigate(`/ready/${game.id}`)}
            >
                <CardMedia
                    component="img"
                    sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover"
                    }}
                    image={game.pictureUrl}
                    alt={game.name}
                />

                <Box
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
                        color: "white",
                        p: 2,
                        pt: 4
                    }}
                >
                    <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                            fontWeight: "bold",
                            textAlign: "center",
                            textShadow: "1px 1px 2px rgba(0,0,0,0.8)",
                            fontSize: "1.1rem",
                            lineHeight: 1.2
                        }}
                    >
                        {game.name}
                    </Typography>
                </Box>
            </Card>

            {/* Hover Popup */}
            {isHovered && (
                <Fade in={isHovered} timeout={300}>
                    <Card
                        sx={{
                            position: 'absolute',
                            left: 280,
                            top: 0,
                            width: 280,
                            height: 350,
                            p: 3,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            bgcolor: 'background.paper',
                            boxShadow: 6,
                            zIndex: 10,
                            borderRadius: 2
                        }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <Box>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 'bold',
                                    mb: 3,
                                    color: 'text.primary'
                                }}
                            >
                                {game.name}
                            </Typography>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mb: 0.5 }}
                                    >
                                        Total Time Played
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 'bold' }}
                                    >
                                        {formatPlaytime(game.totalPlaytimeMinutes)}
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mb: 0.5 }}
                                    >
                                        Last Played
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 'bold' }}
                                    >
                                        {formatLastPlayed(game.lastPlayedAt)}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            fullWidth
                            startIcon={<PlayArrow />}
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/ready/${game.id}`);
                            }}
                            sx={{
                                py: 1.5,
                                borderRadius: '10px',
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}
                        >
                            Play Now
                        </Button>
                    </Card>
                </Fade>
            )}
        </Box>
    );
}