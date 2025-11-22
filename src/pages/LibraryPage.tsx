import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Box, Typography } from '@mui/material';
import { fetchGames } from "../services/gameService";
import type { Game } from "../model/Game";
import Navbar from "../components/shared/Navbar";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import LibraryGrid from "../components/library/LibraryGrid";

export default function LibraryPage() {
    const [games, setGames] = useState<Game[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchGames().then(setGames);
    }, []);

    const favoriteGames = games.filter(g => g.isFavourite);

    return (
        <>
            <Navbar />

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <GameReadySidebar
                    games={games}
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

                        <LibraryGrid games={favoriteGames} />
                    </Container>
                </Box>
            </Box>
        </>
    );
}