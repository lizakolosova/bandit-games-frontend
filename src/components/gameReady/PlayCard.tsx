import { Box, Card, CardContent, Button, Typography, LinearProgress } from '@mui/material';
import { PlayArrow, FavoriteBorder, Favorite } from '@mui/icons-material';
import type { Game } from '../../model/Game';

interface PlayCardProps {
    game: Game;
    isFavourite: boolean;
    onToggleFavourite: () => void;
    onPlay: () => void;
}

export default function PlayCard({ game, isFavourite, onToggleFavourite, onPlay }: PlayCardProps) {
    const achievementProgress = ((game.achievementsUnlocked || 0) / (game.achievementsTotal || 1)) * 100;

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
                            <Typography variant="h6">{game.lastPlayed || 'Never'}</Typography>
                        </Box>

                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Play Time
                            </Typography>
                            <Typography variant="h6">15h 30m</Typography>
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