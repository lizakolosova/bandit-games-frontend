import { useEffect, useState } from "react";
import { useKeycloak } from "@react-keycloak/web";
import {
    Container,
    Typography,
    Box,
    IconButton
} from '@mui/material';
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { fetchGames } from "../services/gameService";
import type { GameDto } from "../model/Game";
import GameCard from "../components/home/GameCard";
import GameCard2 from "../components/home/GameCard2";
import Navbar from "../components/shared/Navbar";

export default function MainPage() {
    const { keycloak } = useKeycloak();

    const [games, setGames] = useState<GameDto[]>([]);
    const [search] = useState("");
    const [currentGameIndex, setCurrentGameIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchGames()
            .then(setGames)
            .catch((err) => {
                console.error("Failed to fetch games:", err);
                setError("Failed to load games");
            })
            .finally(() => setLoading(false));
    }, [keycloak]);

    // Filter to show only APPROVED games
    const filteredGames = games
        .filter(g => g.approved === true)  // ← Add this filter
        .filter(g => g.name.toLowerCase().includes(search.toLowerCase()));

    const handleNext = () => {
        setCurrentGameIndex((prevIndex) =>
            prevIndex === filteredGames.length - 1 ? 0 : prevIndex + 1
        );
    };

    const handlePrevious = () => {
        setCurrentGameIndex((prevIndex) =>
            prevIndex === 0 ? filteredGames.length - 1 : prevIndex - 1
        );
    };

    // Auto-advance to next game every 10 seconds (optional)
    useEffect(() => {
        if (filteredGames.length > 0) {
            const interval = setInterval(handleNext, 10000);
            return () => clearInterval(interval);
        }
    }, [filteredGames.length]);

    if (loading) {
        return (
            <>
                <Navbar />
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <Typography variant="h6" color="text.secondary" sx={{ textAlign: "center" }}>
                        Loading games...
                    </Typography>
                </Container>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <Typography variant="h6" color="error" sx={{ textAlign: "center" }}>
                        {error}
                    </Typography>
                </Container>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <Container maxWidth="lg" sx={{ py: 4 }}>
                {filteredGames.length > 0 ? (
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>

                        {/* this is the previuos button */}
                        <IconButton
                            onClick={handlePrevious}
                            size="large"
                            sx={{
                                color: "primary.main",
                                '&:hover': {
                                    backgroundColor: 'primary.main',
                                    color: 'white'
                                }
                            }}
                        >
                            <ChevronLeft fontSize="large" />
                        </IconButton>

                        {/* game card */}
                        <Box sx={{ flex: 1, maxWidth: 975 }}>
                            <GameCard game={filteredGames[currentGameIndex]} />

                            {/* Game counter */}
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ textAlign: "center", mt: 2 }}
                            >
                                {currentGameIndex + 1} of {filteredGames.length}
                            </Typography>
                        </Box>

                        {/* this is the next button */}
                        <IconButton
                            onClick={handleNext}
                            size="large"
                            sx={{
                                color: "primary.main",
                                '&:hover': {
                                    backgroundColor: 'primary.main',
                                    color: 'white'
                                }
                            }}
                        >
                            <ChevronRight fontSize="large" />
                        </IconButton>
                    </Box>
                ) : (
                    /* Empty State */
                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{
                            textAlign: "center",
                            mt: 4,
                            fontStyle: 'italic'
                        }}
                    >
                        {games.length === 0 ? 'Loading games...' : 'No games found matching your search.'}
                    </Typography>
                )}

                <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
                    {filteredGames.map(game => (
                        <GameCard2 key={game.id} game={game} />
                    ))}
                </Box>

            </Container>
        </>
    );
}