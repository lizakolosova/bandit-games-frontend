import { Container, Box, CircularProgress, Alert } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/shared/Navbar";
import GameRules from "../components/game/GameRules";

import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import type { SidebarGame } from "../components/gameReady/GameReadySidebar";

import PlayCard from "../components/gameReady/PlayCard";
import type { PlayCardGame } from "../components/gameReady/PlayCard";

import AchievementsCard from "../components/gameReady/AchievementsCard";
import type { Achievement } from "../components/gameReady/AchievementsCard";

import LobbyCard from "../components/gameReady/LobbyCard";
import type { Friend } from "../components/gameReady/LobbyCard";

// Backend Services
import { fetchGameById, fetchGames } from "../services/gameService";
import { getLibrary, getLibraryGame, getFriends, addGameToLibrary } from "../services/playerService";
import { createSoloMatch } from "../services/matchService";

// Backend Types
import type { GameDetailsDto } from "../model/Game";

export default function GameReadyPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [gameDetails, setGameDetails] = useState<GameDetailsDto | null>(null);
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [isFavourite, setIsFavourite] = useState(false);
    const [playCardData, setPlayCardData] = useState<PlayCardGame | null>(null);
    const [sidebarGames, setSidebarGames] = useState<SidebarGame[]>([]);
    const [friendsList, setFriendsList] = useState<Friend[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            if (!id) {
                setError("No game ID provided");
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                console.log("Starting to fetch data for game:", id);

                // 1. Fetch Basic Game Details
                const details = await fetchGameById(id);
                console.log("Game details fetched:", details);
                setGameDetails(details);

                // 2. Fetch User Library Data
                const library = await getLibrary();
                console.log("Library fetched:", library);

                const allGames = await fetchGames();
                console.log("All games fetched:", allGames);

                // Merge for sidebar
                const mergedSidebarGames: SidebarGame[] = allGames.map(g => {
                    const libEntry = library.find(l => l.gameId === g.id);
                    return {
                        id: g.id,
                        title: g.name,
                        imageUrl: g.pictureUrl,
                        isInLibrary: !!libEntry,
                        isFavourite: libEntry?.favourite || false,
                        lastPlayed: libEntry?.lastPlayedAt || undefined
                    };
                });
                setSidebarGames(mergedSidebarGames);

                // 3. Fetch Friends
                try {
                    const friendsDto = await getFriends();
                    console.log("Friends fetched:", friendsDto);
                    setFriendsList(friendsDto.map(f => ({
                        id: f.friendId,
                        name: f.username,
                        avatar: f.pictureUrl
                    })));
                } catch (friendError) {
                    console.error("Failed to fetch friends:", friendError);
                    // Continue without friends - don't fail the whole page
                    setFriendsList([]);
                }

                // 4. Fetch User Specific Details for THIS game
                let libDetails = null;
                let isInLibrary = false;

                try {
                    libDetails = await getLibraryGame(id);
                    console.log("Library details for game fetched:", libDetails);
                    isInLibrary = true;
                } catch (libError) {
                    console.log("Game not in library yet (this is OK):", libError);
                    isInLibrary = false;
                }

                // Set favourite status
                setIsFavourite(libDetails?.favourite || false);

                // Always set playCardData - whether in library or not
                const cardData: PlayCardGame = {
                    id: details.id,
                    lastPlayed: libDetails?.lastPlayedAt,
                    achievementsUnlocked: libDetails?.unlockedCount || 0,
                    achievementsTotal: details.achievements?.length || 0,
                    totalPlaytimeMinutes: libDetails?.totalMinutes || 0
                };
                console.log("Setting play card data:", cardData);
                setPlayCardData(cardData);

                // Map Achievements
                const mappedAchievements: Achievement[] = (details.achievements || []).map(ach => {
                    const isUnlocked = isInLibrary &&
                        libDetails?.unlockedAchievements?.some(ua => ua.title === ach.name);
                    return {
                        id: ach.id,
                        title: ach.name,
                        description: ach.description,
                        unlocked: !!isUnlocked,
                        icon: isUnlocked ? "🏆" : "🔒"
                    };
                });
                console.log("Mapped achievements:", mappedAchievements);
                setAchievements(mappedAchievements);

            } catch (error) {
                console.error("Failed to load game data:", error);
                setError(error instanceof Error ? error.message : "Failed to load game data");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    const handlePlayGame = async () => {
        if (!id) return;
        try {
            await addGameToLibrary(id).catch(() => {
                console.log("Game might already be in library");
            });

            const match = await createSoloMatch(id);
            navigate(`/play/${match.matchId}`);
        } catch (error) {
            console.error("Failed to start match:", error);
            alert("Failed to start game. Please try again.");
        }
    };

    const handleToggleFavorite = async () => {
        setIsFavourite(!isFavourite);
        console.log("Toggle favorite not implemented in backend yet");
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
                    <CircularProgress />
                </Box>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />
                <Container>
                    <Alert severity="error" sx={{ mt: 4 }}>
                        {error}
                    </Alert>
                </Container>
            </>
        );
    }

    if (!gameDetails) {
        return (
            <>
                <Navbar />
                <Container>
                    <Alert severity="warning" sx={{ mt: 4 }}>
                        Game not found
                    </Alert>
                </Container>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <GameReadySidebar
                    games={sidebarGames}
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
                                backgroundImage: `url(${gameDetails.pictureUrl || 'https://via.placeholder.com/800x300?text=No+Image'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        />

                        {/* Play Card - Always render if playCardData exists */}
                        {playCardData ? (
                            <PlayCard
                                game={playCardData}
                                isFavourite={isFavourite}
                                onToggleFavourite={handleToggleFavorite}
                                onPlay={handlePlayGame}
                            />
                        ) : (
                            <Alert severity="info" sx={{ mb: 4 }}>
                                Loading game stats...
                            </Alert>
                        )}

                        <Box sx={{ display: 'flex', gap: 3, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
                            {/* Left Column - Achievements */}
                            <Box sx={{ flex: 2, minWidth: 0 }}>
                                <AchievementsCard
                                    achievementsUnlocked={playCardData?.achievementsUnlocked || 0}
                                    achievementsTotal={playCardData?.achievementsTotal || 0}
                                    achievements={achievements}
                                />
                            </Box>

                            {/* Right Column */}
                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3, minWidth: { xs: '100%', md: 300 } }}>
                                <LobbyCard friends={friendsList} />

                                <GameRules
                                    rules={gameDetails.rules || "No rules provided yet."}
                                />
                            </Box>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </>
    );
}