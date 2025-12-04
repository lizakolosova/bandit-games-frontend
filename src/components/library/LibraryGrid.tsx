import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from "react-router-dom";
import type { GameDto } from "../../model/Game";
import LibraryCard from "./LibraryCard";

interface LibraryGridProps {
    games: (GameDto & {
        favourite?: boolean;
        lastPlayedAt?: string;
        totalPlaytimeMinutes?: number;
        addedAt?: string;
    })[];
}

export default function LibraryGrid({ games }: LibraryGridProps) {
    const navigate = useNavigate();

    if (games.length === 0) {
        return (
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
                    Your library is empty
                </Typography>
                <Typography
                    variant="body1"
                    color="text.secondary"
                >
                    Add games to your favorites to see them here
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    sx={{ mt: 3 }}
                    onClick={() => navigate('/')}
                >
                    Browse Games
                </Button>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 1,
                position: 'relative'
            }}
        >
            {games.map(game => (
                <LibraryCard key={game.id} game={game} />
            ))}
        </Box>
    );
}