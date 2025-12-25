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
import { createInstantGameRoom } from "../services/gameRoomService";
import type { GameDto, GameDetailsDto, LibraryGameDetailsDto } from "../model/Game";

export default function GamePage() {
    const { id } = useParams<{ id: string }>();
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

        getLibraryGame(id).then((lib) => {
            setLibraryDetails(lib);
            setIsFavourite(lib.favourite ?? false);
        }).catch(() => {
            setLibraryDetails(null);
        });
    }, [id]);

    const handleAddToLibrary = async () => {
        if (!id) return;
        try {
            await addGameToLibrary(id);
            const lib = await getLibraryGame(id);
            setLibraryDetails(lib);
            setIsFavourite(lib.favourite ?? false);
        } catch (error) {
            console.error("Failed to add game to library:", error);
        }
    };

    const handlePlayGame = async () => {
        if (!id) {
            console.error("Game ID is missing.");
            return;
        }

        try {
            // Create game room
            console.log("Creating game room for game:", id);
            const room = await createInstantGameRoom(id);
            console.log("Game room created:", room);

            // Navigate to game ready page with the game room ID
            navigate(`/ready/${room.gameRoomId}`);
        } catch (error) {
            console.error("Failed to create game room:", error);
            alert("Failed to start game. Please try again.");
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
                <GameImageCarousel images={game.pictureUrl ? [game.pictureUrl] : ['/placeholder-game.jpg']} />

                <Box sx={{ display: "flex", mt: 3, gap: 4 }}>
                    <Box sx={{ flex: 2 }}>
                        <GameHeader
                            title={game.name}
                            isFavourite={isFavourite}
                            onToggleFavourite={() => {
                                setIsFavourite((f) => !f);
                            }}
                            onPlay={handlePlayGame}
                            onAddToLibrary={handleAddToLibrary}
                            isInLibrary={!!libraryDetails}
                        />

                        <GameDetails game={game} libraryDetails={libraryDetails} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                        <GameRules rules={game.rules || "Rules will be provided by backend."} />
                    </Box>
                </Box>

                <GameCarousel games={allGames} />
            </Container>
        </>
    );
}