import { Box, Card, CardContent, Button, Typography, LinearProgress } from '@mui/material';
import { PlayArrow, FavoriteBorder, Favorite } from '@mui/icons-material';

// Define the interface locally or import from a shared types file
export interface PlayCardGame {
    id: string;
    lastPlayed?: string;
    achievementsUnlocked?: number;
    achievementsTotal?: number;
    totalPlaytimeMinutes?: number;
}

interface PlayCardProps {
    game: PlayCardGame;
    isFavourite: boolean;
    onToggleFavourite: () => void;
    onPlay: () => void;
    canPlay?: boolean;  // ← Add this prop
    playButtonText?: string;  // ← Add this prop
}

export default function PlayCard({
                                     game,
                                     isFavourite,
                                     onToggleFavourite,
                                     onPlay,
                                     canPlay = true,  // ← Default to true for backwards compatibility
                                     playButtonText = "Play"  // ← Default text
                                 }: PlayCardProps) {

    const total = game.achievementsTotal || 1;
    const achievementProgress = ((game.achievementsUnlocked || 0) / total) * 100;

    // Convert minutes to readable H/M
    const hours = Math.floor((game.totalPlaytimeMinutes || 0) / 60);
    const mins = (game.totalPlaytimeMinutes || 0) % 60;
    const timeString = `${hours}h ${mins}m`;

    return (
        <Card sx={{ mb: 4, p: 3 }}>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                    <Button
                        variant="contained"
                        color="secondary"
                        size="large"
                        startIcon={<PlayArrow />}
                        onClick={onPlay}
                        disabled={!canPlay}  // ← Disable based on prop
                        sx={{ px: 4, py: 1.5, borderRadius: '10px', fontWeight: 'bold' }}
                    >
                        {playButtonText}
                    </Button>

                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        startIcon={isFavourite ? <Favorite /> : <FavoriteBorder />}
                        onClick={onToggleFavourite}
                        sx={{ px: 4, py: 1.5, borderRadius: '10px' }}
                    >
                        {isFavourite ? 'Remove from Favorites' : 'Add to Favorites'}
                    </Button>

                    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Last Played
                            </Typography>
                            <Typography variant="h6">
                                {game.lastPlayed ? new Date(game.lastPlayed).toLocaleDateString() : 'Never'}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Play Time
                            </Typography>
                            <Typography variant="h6">{timeString}</Typography>
                        </Box>

                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Achievements
                            </Typography>
                            <Typography variant="h6">
                                {game.achievementsUnlocked || 0}/{game.achievementsTotal || 0}
                            </Typography>
                            <LinearProgress
                                variant="determinate"
                                value={achievementProgress}
                                sx={{ mt: 1, height: 8, borderRadius: 4 }}
                            />
                        </Box>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}