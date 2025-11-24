import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Box, Typography } from '@mui/material';
import { getLibrary } from "../services/playerService";
import type { GameLibraryDto } from "../model/Game";
import Navbar from "../components/shared/Navbar";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import LibraryGrid from "../components/library/LibraryGrid";
import { fetchGames } from "../services/gameService";
import type { GameDto } from "../model/Game";

export default function LibraryPage() {
    const [libraryGames, setLibraryGames] = useState<GameLibraryDto[]>([]);
    const [allGames, setAllGames] = useState<GameDto[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        Promise.all([
            getLibrary(),
            fetchGames()
        ])
            .then(([library, games]) => {
                setLibraryGames(library);
                setAllGames(games);
            })
            .catch((err) => {
                console.error("Failed to fetch library:", err);
            })
            .finally(() => setLoading(false));
    }, []);

    // Filter for favorite games only
    const favoriteGames = libraryGames.filter(g => g.favourite);

    // Map library games to full game details for display
    const favoriteGamesWithDetails = favoriteGames
        .map(libGame => {
            const gameDetails = allGames.find(g => g.id === libGame.gameId);
            if (!gameDetails) return null;

            return {
                ...gameDetails,
                isFavourite: libGame.favourite,
                lastPlayed: libGame.lastPlayedAt
                    ? new Date(libGame.lastPlayedAt).toLocaleDateString()
                    : undefined
            };
        })
        .filter(Boolean) as (GameDto & { isFavourite: boolean; lastPlayed?: string })[];

    if (loading) {
        return (
            <>
                <Navbar />
                <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                    <Container maxWidth="xl" sx={{ mt: 4 }}>
                        <Typography variant="h6" color="text.secondary" sx={{ textAlign: "center" }}>
                            Loading library...
                        </Typography>
                    </Container>
                </Box>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <GameReadySidebar
                    games={allGames}
                    onGameSelect={(gameId) => navigate(`/games/${gameId}`)}
                />

                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Container maxWidth="xl">
                        <Typography
                            variant="h4"
                            sx={{
                                mb: 4,
                                fontWeight: 'bold',
                                color: 'text.primary'
                            }}
                        >
                            My Library
                        </Typography>

                        <LibraryGrid games={favoriteGamesWithDetails} />
                    </Container>
                </Box>
            </Box>
        </>
    );
}