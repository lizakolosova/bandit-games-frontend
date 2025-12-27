import { Container, Box, CircularProgress, Alert } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/shared/Navbar";
import GameRules from "../components/game/GameRules";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import PlayCard from "../components/gameReady/PlayCard";
import AchievementsCard from "../components/gameReady/AchievementsCard";
import LobbyCard from "../components/gameReady/LobbyCard";

import type { SidebarGame } from "../components/gameReady/GameReadySidebar";
import type { PlayCardGame } from "../components/gameReady/PlayCard";
import type { Achievement } from "../components/gameReady/AchievementsCard";
import type { Friend } from "../components/gameReady/LobbyCard";
import type { GameDetailsDto } from "../model/Game";
import { getGameUrl } from '../config/gameUrls.ts';

import { fetchGameById, fetchGames } from "../services/gameService";
import { getLibrary, getLibraryGame, getFriends } from "../services/playerService";
import {
    acceptGameRoomInvitation,
    fetchGameRoomById,
    finalizeRoom,
    rejectGameRoomInvitation
} from "../services/gameRoomService";
import {getLatestMatch} from "../services/matchService";
import { useGameRoomWebSocket } from "../hooks/useGameRoomWebSocket";
import keycloak from "../context/keycloak.ts";

export default function GameReadyPage() {
    const { id: gameRoomId } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [gameDetails, setGameDetails] = useState<GameDetailsDto | null>(null);
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [isFavourite, setIsFavourite] = useState(false);
    const [playCardData, setPlayCardData] = useState<PlayCardGame | null>(null);
    const [sidebarGames, setSidebarGames] = useState<SidebarGame[]>([]);
    const [friendsList, setFriendsList] = useState<Friend[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [gameRoomStatus, setGameRoomStatus] = useState<string>('WAITING');
    const [isHost, setIsHost] = useState(false);
    const [canStartMatch, setCanStartMatch] = useState(false);
    const [hostName, setHostName] = useState<string>("Host");
    const [invitedPlayerName, setInvitedPlayerName] = useState<string | undefined>(undefined);


    // WebSocket connection for real-time updates
    useGameRoomWebSocket({
        gameRoomId: gameRoomId || '',
        onStatusUpdate: (update) => {
            console.log('📊 Status update received:', update);
            setGameRoomStatus(update.status);

            const currentUserId = keycloak.tokenParsed?.sub;
            const userIsHost = update.invitedPlayerId !== currentUserId;

            // Update canStartMatch when status changes
            if (update.status === 'READY' && userIsHost) {
                setCanStartMatch(true);
            } else {
                setCanStartMatch(false);
            }

            // Update invited player name if it changed
            if (update.invitedPlayerId && !invitedPlayerName) {
                if (update.invitedPlayerId === currentUserId) {
                    setInvitedPlayerName(keycloak.tokenParsed?.preferred_username || "You");
                } else {
                    setInvitedPlayerName("Player 2");
                }
            }
        },
        onMatchStarted: (matchId) => {
            console.log('🎮 Match started, navigating to:', matchId);
            const currentUserId = keycloak.tokenParsed?.sub;
            // Auto-redirect both players to the game
            if (gameDetails) {
                const gameUrl = getGameUrl(gameDetails.name);
                window.location.href = `${gameUrl}/match/${matchId}?user=${currentUserId}`;
            }
        }
    });

    useEffect(() => {
        const loadData = async () => {
            if (!gameRoomId) {
                setError("No game room ID provided");
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                console.log("Fetching game room:", gameRoomId);

                const gameRoom = await fetchGameRoomById(gameRoomId);
                const gameId = gameRoom.gameId;
                setGameRoomStatus(gameRoom.status);
                console.log("Game room fetched. Game ID:", gameId);

                const currentUserId = keycloak.tokenParsed?.sub;
                const currentUsername = keycloak.tokenParsed?.preferred_username || "You";

                const userIsHost = gameRoom.hostPlayerId === currentUserId;
                setIsHost(userIsHost);
                setCanStartMatch(gameRoom.status === 'READY' && userIsHost);

                if (userIsHost) {
                    setHostName(currentUsername);
                } else {
                    setHostName("Host");
                }

                if (gameRoom.invitedPlayerId) {
                    if (gameRoom.invitedPlayerId === currentUserId) {
                        setInvitedPlayerName(currentUsername);
                    } else {
                        setInvitedPlayerName("Player 2");
                    }
                } else {
                    setInvitedPlayerName(undefined);
                }

                const details = await fetchGameById(gameId);
                console.log("Game details fetched:", details);
                setGameDetails(details);

                const library = await getLibrary();
                const allGames = await fetchGames();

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

                try {
                    const friendsDto = await getFriends();
                    setFriendsList(friendsDto.map(f => ({
                        id: f.friendId,
                        name: f.username,
                        avatar: f.pictureUrl
                    })));
                } catch (friendError) {
                    console.error("Failed to fetch friends:", friendError);
                    setFriendsList([]);
                }

                let libDetails = null;
                let isInLibrary = false;

                try {
                    libDetails = await getLibraryGame(gameId);
                    console.log("Library details for game fetched:", libDetails);
                    isInLibrary = true;
                } catch (libError) {
                    console.log("Game not in library yet:", libError);
                    isInLibrary = false;
                }

                setIsFavourite(libDetails?.favourite || false);

                const cardData: PlayCardGame = {
                    id: gameId,
                    lastPlayed: libDetails?.lastPlayedAt,
                    achievementsUnlocked: libDetails?.unlockedCount || 0,
                    achievementsTotal: details.achievements?.length || 0,
                    totalPlaytimeMinutes: libDetails?.totalMinutes || 0
                };
                setPlayCardData(cardData);

                const mappedAchievements: Achievement[] = (details.achievements || []).map(ach => {
                    const isUnlocked = !!(
                        isInLibrary &&
                        libDetails?.unlockedAchievements?.some(
                            ua => ua.achievementId === ach.id
                        )
                    );

                    return {
                        id: ach.id,
                        title: ach.name,
                        description: ach.description,
                        unlocked: isUnlocked,
                        icon: isUnlocked ? "🏆" : "🔒"
                    };
                });
                setAchievements(mappedAchievements);

            } catch (error) {
                console.error("Failed to load game data:", error);
                setError(error instanceof Error ? error.message : "Failed to load game data");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [gameRoomId]);

    const handleAcceptInvitation = async () => {
        if (!gameRoomId) return;
        try {
            console.log("Accepting invitation for game room:", gameRoomId);
            await acceptGameRoomInvitation(gameRoomId);
            console.log("✅ Invitation accepted");
            // No need to reload - WebSocket will update the UI
        } catch (error) {
            console.error("Failed to accept invitation:", error);
            if (error instanceof Error) {
                alert(`Failed to accept invitation: ${error.message}`);
            } else {
                alert("Failed to accept invitation");
            }
        }
    };

    const handleRejectInvitation = async () => {
        if (!gameRoomId) return;
        try {
            await rejectGameRoomInvitation(gameRoomId);
            navigate('/');
        } catch (error) {
            console.error("Failed to reject invitation:", error);
        }
    };

    const handlePlayGame = async () => {
        if (!gameRoomId) return;

        try {
            console.log("Finalizing game room:", gameRoomId);

            const finalizedRoom = await finalizeRoom(gameRoomId);
            console.log("Game room finalized:", finalizedRoom);

            const currentUserId = keycloak.tokenParsed?.sub;
            if (!currentUserId) throw new Error("User ID not found in Keycloak token");

            await new Promise(resolve => setTimeout(resolve, 2000));

            const latestMatchId = await getLatestMatch(currentUserId);
            console.log("Latest match ID:", latestMatchId);

            navigate(`http://localhost:5174/match/${latestMatchId}?user=${currentUserId}`);
        } catch (error) {
            console.error("Failed to start match:", error);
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
                    onGameSelect={(gameId) => navigate(`/games/${gameId}`)}
                    currentGameId={gameRoomId}
                />

                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Container maxWidth="xl">
                        <Box
                            sx={{
                                width: '100%',
                                height: 300,
                                borderRadius: 3,
                                overflow: 'hidden',
                                mb: 4,
                                backgroundImage: `url(${gameDetails.pictureUrl || 'https://via.placeholder.com/800x300'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        />

                        {playCardData ? (
                            <PlayCard
                                game={playCardData}
                                isFavourite={isFavourite}
                                onToggleFavourite={handleToggleFavorite}
                                onPlay={handlePlayGame}
                                canPlay={canStartMatch}
                                playButtonText={
                                    gameRoomStatus === 'WAITING'
                                        ? 'Waiting for players...'
                                        : 'Start Match'
                                }
                            />
                        ) : (
                            <Alert severity="info" sx={{ mb: 4 }}>
                                Loading game stats...
                            </Alert>
                        )}

                        <Box sx={{ display: 'flex', gap: 3, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
                            <Box sx={{ flex: 2, minWidth: 0 }}>
                                <AchievementsCard
                                    achievementsUnlocked={playCardData?.achievementsUnlocked || 0}
                                    achievementsTotal={playCardData?.achievementsTotal || 0}
                                    achievements={achievements}
                                />
                            </Box>

                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3, minWidth: { xs: '100%', md: 300 } }}>
                                <LobbyCard
                                    friends={friendsList}
                                    gameRoomStatus={gameRoomStatus}
                                    isHost={isHost}
                                    hostName={hostName}
                                    gameRoomId={gameRoomId}
                                    invitedPlayerName={invitedPlayerName}
                                    onAcceptInvitation={!isHost ? handleAcceptInvitation : undefined}
                                    onRejectInvitation={!isHost ? handleRejectInvitation : undefined}
                                    onInviteFriend={isHost ? () => {} : undefined}
                                />
                                <GameRules rules={gameDetails.rules || "No rules provided yet."} />
                            </Box>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </>
    );
}