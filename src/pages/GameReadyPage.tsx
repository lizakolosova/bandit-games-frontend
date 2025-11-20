import { Container, Box, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/shared/Navbar";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import PlayCard from "../components/gameReady/PlayCard";
import AchievementsCard from "../components/gameReady/AchievementsCard";
import GameRules from "../components/game/GameRules";
import LobbyCard from "../components/gameReady/LobbyCard";

import { fetchGameById, fetchGames } from "../services/gameService";
import type { Game } from "../model/Game";
import type { Achievement } from "../components/gameReady/AchievementsCard";
import type { Friend } from "../components/gameReady/LobbyCard";

// Mock achievements and friends data (replace with backend calls later)
const mockAchievements: Achievement[] = [
    { id: 1, title: "First Win", description: "Win your first game", unlocked: true, icon: "🏆" },
    { id: 2, title: "Speed Demon", description: "Win a game in under 2 minutes", unlocked: true, icon: "⚡" },
    { id: 3, title: "Strategist", description: "Win without letting opponent connect 3", unlocked: true, icon: "🎯" },
    { id: 4, title: "10 Wins", description: "Win 10 games", unlocked: false, icon: "🔟" },
    { id: 5, title: "Unbeatable", description: "Win 5 games in a row", unlocked: false, icon: "👑" },
    { id: 6, title: "Marathon", description: "Play for 20 hours total", unlocked: false, icon: "⏱️" },
    { id: 7, title: "Social Butterfly", description: "Play with 10 different friends", unlocked: false, icon: "🦋" },
    { id: 8, title: "Comeback King", description: "Win after being behind", unlocked: false, icon: "🔄" },
    { id: 9, title: "Perfect Game", description: "Win without a single mistake", unlocked: false, icon: "💎" },
    { id: 10, title: "Master", description: "Unlock all achievements", unlocked: false, icon: "🌟" }
];

const mockFriends: Friend[] = [
    { id: 2, name: "Player123" },
    { id: 3, name: "GameMaster" },
    { id: 4, name: "ProGamer99" }
];

export default function GameReadyPage() {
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

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <GameReadySidebar
                    games={allGames}
                    onGameSelect={(gameId) => navigate(`/ready/${gameId}`)}
                />

                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Container maxWidth="xl">
                        {/* Hero Image */}
                        <Box
                            sx={{
                                width: '100%',
                                height: 300,
                                borderRadius: 3,
                                overflow: 'hidden',
                                mb: 4,
                                backgroundImage: `url(${game.imageUrl})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        />

                        {/* Play Card */}
                        <PlayCard
                            game={game}
                            isFavourite={isFavourite}
                            onToggleFavourite={() => setIsFavourite((f) => !f)}
                            onPlay={() => navigate(`/play/${game.id}`)}
                        />

                        <Box sx={{ display: 'flex', gap: 3 }}>
                            {/* Left Column - Achievements */}
                            <Box sx={{ flex: 2 }}>
                                <AchievementsCard
                                    achievementsUnlocked={game.achievementsUnlocked || 0}
                                    achievementsTotal={game.achievementsTotal || 0}
                                    achievements={mockAchievements}
                                />
                            </Box>

                            {/* Right Column */}
                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
                                <LobbyCard friends={mockFriends} />

                                <GameRules rules="Rules will be provided by backend. Connect four of your colored discs in a row to win." />
                            </Box>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </>
    );
}