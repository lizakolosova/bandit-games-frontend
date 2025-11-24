import { Container, Box, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/shared/Navbar";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import PlayCard from "../components/gameReady/PlayCard";
import AchievementsCard from "../components/gameReady/AchievementsCard";
import GameRules from "../components/game/GameRules";
import LobbyCard from "../components/gameReady/LobbyCard";

import { fetchGames, fetchGameById } from "../services/gameService";
import {  addGameToLibrary } from "../services/playerService";
import { getFriends } from "../services/playerService";
import type { GameDto, LibraryGameDetailsDto, FriendDto } from "../model/Game";
import type { Achievement } from "../components/gameReady/AchievementsCard";
import type { Friend } from "../components/gameReady/LobbyCard";

export default function GameReadyPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [game, setGame] = useState<LibraryGameDetailsDto | null>(null);
    const [allGames, setAllGames] = useState<GameDto[]>([]);
    const [friends, setFriends] = useState<Friend[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFavourite, setIsFavourite] = useState(false);

    useEffect(() => {
        fetchGames().then(setAllGames).catch(console.error);

        getFriends()
            .then((friendsData: FriendDto[]) => {
                const mappedFriends: Friend[] = friendsData.map(f => ({
                    id: parseInt(f.friendId) || 0,
                    name: f.username,
                    avatar: f.pictureUrl
                }));
                setFriends(mappedFriends);
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        if (!id) return;

        setLoading(true);

        fetchGameById(id)
            .then((g) => {
                setGame({
                    ...g,
                    gameId: g.id,
                    favourite: false,
                });
                setIsFavourite(false);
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
            await addGameToLibrary(id);
            setIsFavourite((f) => !f);
        } catch (error) {
            console.error("Failed to toggle favourite:", error);
        }
    };

    const handlePlay = () => {
        if (game) {
            navigate(`/play/${game.gameId}`);
        }
    };

    // Map achievements from backend to component format
    const mappedAchievements: Achievement[] = game?.unlockedAchievements?.map((a, idx) => ({
        id: idx + 1,
        title: a.title,
        description: a.description,
        unlocked: true,
        icon: "🏆"
    })) || [];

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
                <Container maxWidth="xl">
                    <Box sx={{ textAlign: "center", mt: 10 }}>
                        Game not found in your library
                    </Box>
                </Container>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <GameReadySidebar
                    games={allGames}
                    onGameSelect={(gameId) => navigate(`/ready/${gameId}`)}
                    currentGameId={id}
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
                                backgroundImage: `url(${game.pictureUrl || ''})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundColor: 'background.paper'
                            }}
                        />

                        {/* Play Card */}
                        <PlayCard
                            game={game}
                            isFavourite={isFavourite}
                            onToggleFavourite={handleToggleFavourite}
                            onPlay={handlePlay}
                        />

                        <Box sx={{ display: 'flex', gap: 3 }}>
                            {/* Left Column - Achievements */}
                            <Box sx={{ flex: 2 }}>
                                <AchievementsCard
                                    achievementsUnlocked={game.unlockedCount || 0}
                                    achievementsTotal={game.achievementCount || 0}
                                    achievements={mappedAchievements}
                                />
                            </Box>

                            {/* Right Column */}
                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
                                <LobbyCard friends={friends} />

                                <GameRules rules="Rules will be provided by backend. Connect four of your colored discs in a row to win." />
                            </Box>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </>
    );
}