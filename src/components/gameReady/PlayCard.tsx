import { Box, Card, CardContent, Button, Typography, LinearProgress } from '@mui/material';
import { PlayArrow, FavoriteBorder, Favorite } from '@mui/icons-material';

import type { LibraryGameDetailsDto } from '../../model/Game';

interface PlayCardProps {
    game: LibraryGameDetailsDto;
    isFavourite: boolean;
    onToggleFavourite: () => void;
    onPlay: () => void;
}

export default function PlayCard({ game, isFavourite, onToggleFavourite, onPlay }: PlayCardProps) {

    const achievementProgress = game.achievementCount && game.unlockedCount
        ? (game.unlockedCount / game.achievementCount) * 100
        : 0;

    const formatDate = (dateString?: string | null) => {
        if (!dateString) return 'Never';
        return new Date(dateString).toLocaleDateString();
    };

    const formatPlaytime = (minutes?: number) => {
        if (!minutes) return '0h 0m';
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}m`;
    };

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
                        sx={{ px: 4, py: 1.5, borderRadius: '10px', fontWeight: 'bold' }}
                    >
                        Play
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
                                {formatDate(game.lastPlayedAt)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Play Time
                            </Typography>
                            <Typography variant="h6">
                                {formatPlaytime(game.totalMinutes)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Achievements
                            </Typography>
                            <Typography variant="h6">
                                {game.unlockedCount || 0}/{game.achievementCount || 0}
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