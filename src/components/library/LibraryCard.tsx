import { Card, CardMedia, CardContent, Typography, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import type { GameDto } from '../../model/Game';

interface LibraryCardProps {
    game: GameDto & {
        isFavourite?: boolean;
        lastPlayed?: string;
    };
}

export default function LibraryCard({ game }: LibraryCardProps) {

    const navigate = useNavigate();

    return (
        <Card
            onClick={() => navigate(`/ready/${game.id}`)}
            sx={{
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4
                }
            }}
        >
            <CardMedia
                component="img"
                height="200"
                image={game.pictureUrl || '/placeholder-game.png'}
                alt={game.name}
                sx={{ objectFit: 'cover' }}
            />

            <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {game.name}
                </Typography>

                {game.category && (
                    <Chip
                        label={game.category}
                        size="small"
                        color="secondary"
                        variant="outlined"
                        sx={{ mb: 1 }}
                    />
                )}

                {game.lastPlayed && (
                    <Typography variant="body2" color="text.secondary">
                        Last played: {game.lastPlayed}
                    </Typography>
                )}

                {game.averageMinutes && (
                    <Typography variant="body2" color="text.secondary">
                        Avg. {game.averageMinutes} min
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}