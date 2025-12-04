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
import type { GameDto, GameDetailsDto, LibraryGameDetailsDto } from "../model/Game";

export default function GamePage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [game, setGame] = useState<GameDetailsDto | null>(null);
    const [libraryDetails, setLibraryDetails] = useState<LibraryGameDetailsDto | null>(null);
    const [allGames, setAllGames] = useState<GameDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFavourite, setIsFavourite] = useState(false);

    useEffect(() => {
        fetchGames().then(setAllGames);
    }, []);

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        fetchGameById(id).then((g) => {
            setGame(g);
            setLoading(false);
        });

        // Try to get library details (if user has this game in library)
        getLibraryGame(id).then((lib) => {
            setLibraryDetails(lib);
            setIsFavourite(lib.favourite ?? false);
        }).catch(() => {
            // Game not in library yet, that's okay
            setLibraryDetails(null);
        });
    }, [id]);

    const handleAddToLibrary = async () => {
        if (!id) return;
        try {
            await addGameToLibrary(id);
            // Refresh library details
            const lib = await getLibraryGame(id);
            setLibraryDetails(lib);
            setIsFavourite(lib.favourite ?? false);
        } catch (error) {
            console.error("Failed to add game to library:", error);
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

    if (!game) return <div>Game not found</div>;

    return (
        <>
            <Navbar />

            <Container maxWidth="lg" sx={{ mt: 4 }}>
                {/* Top image */}
                <GameImageCarousel images={game.pictureUrl ? [game.pictureUrl] : ['/placeholder-game.jpg']} />

                <Box sx={{ display: "flex", mt: 3, gap: 4 }}>
                    {/* LEFT SIDE */}
                    <Box sx={{ flex: 2 }}>
                        <GameHeader
                            title={game.name}
                            isFavourite={isFavourite}
                            onToggleFavourite={() => {
                                // TODO: Implement favorite toggle API call when backend supports it
                                setIsFavourite((f) => !f);
                            }}
                            onPlay={() => navigate(`/ready/${game.id}`)}
                            onAddToLibrary={handleAddToLibrary}
                            isInLibrary={!!libraryDetails}
                        />

                        <GameDetails game={game} libraryDetails={libraryDetails} />
                    </Box>

                    {/* RIGHT SIDE */}
                    <Box sx={{ flex: 1 }}>
                        <GameRules rules={game.rules || "Rules will be provided by backend. And also I am not sure how will this work even."} />
                    </Box>
                </Box>

                {/* GAME CAROUSEL BELOW EVERYTHING */}
                <GameCarousel games={allGames} />
            </Container>
        </>
    );
}