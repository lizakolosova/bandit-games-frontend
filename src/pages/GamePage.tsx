import { Container, Box, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/shared/Navbar";
import GameImageCarousel from "../components/game/GameImageCarousel";
import GameHeader from "../components/game/GameHeader";
import GameDetails from "../components/game/GameDetails";
import GameRules from "../components/game/GameRules";
import GameCarousel from "../components/game/GameCarousel";

import { fetchGameById, fetchGames } from "../services/gameService";
import { addGameToLibrary, getLibraryGame } from "../services/playerService";
import type { GameDetailsDto, GameDto } from "../model/Game";

export default function GamePage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [game, setGame] = useState<GameDetailsDto | null>(null);
    const [allGames, setAllGames] = useState<GameDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFavourite, setIsFavourite] = useState(false);

    useEffect(() => {
        fetchGames().then(setAllGames).catch(console.error);
    }, []);

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        fetchGameById(id)
            .then((g) => {
                setGame(g);

                // Check if game is in library and favorited
                getLibraryGame(id)
                    .then((libraryGame) => {
                        setIsFavourite(libraryGame.favourite ?? false);
                    })
                    .catch(() => {
                        // Game not in library yet
                        setIsFavourite(false);
                    });
            })
            .catch((err) => {
                console.error("Failed to fetch game:", err);
                setGame(null);
            })
            .finally(() => setLoading(false));
    }, [id]);

    const handleToggleFavourite = async () => {
        if (!id) return;

        try {
            // Add to library if not already there
            await addGameToLibrary(id);
            setIsFavourite((f) => !f);
        } catch (error) {
            console.error("Failed to toggle favourite:", error);
        }
    };

    const handlePlay = () => {
        if (game) {
            navigate(`/ready/${game.id}`);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                    <CircularProgress />
                </Box>
            </>
        );
    }

    if (!game) {
        return (
            <>
                <Navbar />
                <Container maxWidth="lg" sx={{ mt: 4 }}>
                    <Box sx={{ textAlign: "center" }}>
                        Game not found
                    </Box>
                </Container>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <Container maxWidth="lg" sx={{ mt: 4 }}>
                <GameImageCarousel images={game.pictureUrl ? [game.pictureUrl] : []} />

                <Box sx={{ display: "flex", mt: 3, gap: 4 }}>
                    <Box sx={{ flex: 2 }}>
                        <GameHeader
                            title={game.name}
                            isFavourite={isFavourite}
                            onToggleFavourite={handleToggleFavourite}
                            onPlay={handlePlay}
                        />

                        <GameDetails game={game} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                        <GameRules rules={game.rules || "Game rules will be available soon."} />
                    </Box>
                </Box>

                <GameCarousel games={allGames} />
            </Container>
        </>
    );
}