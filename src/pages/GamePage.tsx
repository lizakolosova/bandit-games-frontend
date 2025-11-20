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
import type { Game } from "../model/Game";

export default function GamePage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [game, setGame] = useState<Game | null>(null);
    const [allGames, setAllGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFavourite, setIsFavourite] = useState(false);

    useEffect(() => {
        fetchGames().then(setAllGames);
    }, []);

    useEffect(() => {
        fetchGameById(Number(id)).then((g) => {
            setGame(g ?? null);
            setIsFavourite(g?.isFavourite ?? false);
            setLoading(false);
        });
    }, [id]);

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
                <GameImageCarousel images={[game.imageUrl]} />

                <Box sx={{ display: "flex", mt: 3, gap: 4 }}>
                    {/* LEFT SIDE */}
                    <Box sx={{ flex: 2 }}>
                        <GameHeader
                            title={game.title}
                            isFavourite={isFavourite}
                            onToggleFavourite={() => setIsFavourite((f) => !f)}
                            onPlay={() => navigate(`/ready/${game.id}`)}
                        />

                        <GameDetails game={game} />
                    </Box>

                    {/* RIGHT SIDE */}
                    <Box sx={{ flex: 1 }}>
                        <GameRules rules="Rules will be provided by backend. And also I am not sure how will this work even." />
                    </Box>
                </Box>

                {/* GAME CAROUSEL BELOW EVERYTHING */}
                <GameCarousel games={allGames} />
            </Container>
        </>
    );
}
