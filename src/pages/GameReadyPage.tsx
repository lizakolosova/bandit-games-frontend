import { Container, Box, CircularProgress, Alert } from "@mui/material";
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/shared/Navbar";
import GameRules from "../components/game/GameRules";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import PlayCard from "../components/gameReady/PlayCard";
import AchievementsCard from "../components/gameReady/AchievementsCard";
import LobbyCard from "../components/gameReady/LobbyCard";
import GameStats from "../components/gameReady/GameStats.tsx";

import type { SidebarGame } from "../components/gameReady/GameReadySidebar";
import type { PlayCardGame } from "../components/gameReady/PlayCard";
import type { Achievement } from "../components/gameReady/AchievementsCard";
import type { Friend } from "../components/gameReady/LobbyCard";
import type { GameDetailsDto } from "../model/Game";
import type { GameHistoryStats } from "../components/gameReady/GameStats.tsx";

import GameStatsCompare from "../components/gameReady/GameStatsCompare.tsx";
import type { CompareStats } from "../components/gameReady/GameStatsCompare.tsx";
import MatchHistory from "../components/gameReady/MatchHistory";
import type { MatchHistoryDto } from "../model/Game";

import { fetchGameById, fetchGames } from "../services/gameService";
import { getLibrary, getLibraryGame, getFriends, getPlayerGameLibraryDetails, getMatchHistory } from "../services/playerService";
import {
    acceptGameRoomInvitation,
    fetchGameRoomById,
    finalizeRoom,
    rejectGameRoomInvitation,
    acceptAsAI
} from "../services/gameRoomService";
import { useGameRoomWebSocket } from "../hooks/useGameRoomWebSocket";
import keycloak from "../context/keycloak.ts";
import config from "../../config.json"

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
    const [gameHistory, setGameHistory] = useState<GameHistoryStats | null>(null);

    const [compareOpen, setCompareOpen] = useState(false);
    const [compareLoading, setCompareLoading] = useState(false);
    const [compareFriendName, setCompareFriendName] = useState("Friend");
    const [compareFriendStats, setCompareFriendStats] = useState<CompareStats | null>(null);
    const [matchHistory, setMatchHistory] = useState<MatchHistoryDto[]>([]);

    const AI_PLAYER_ID = "00000000-0000-0000-0000-000000000001";
    const CHESS_GAME_ID = '8496c496-a884-48ed-9bb3-7c3aa50fb8ca';

    // Use ref to track invited player ID for WebSocket callback
    const invitedPlayerIdRef = useRef<string | null>(null);

    useGameRoomWebSocket({
        gameRoomId: gameRoomId || '',
        onStatusUpdate: (update) => {
            console.log('📊 Status update received by:', keycloak.tokenParsed?.preferred_username, update);
            setGameRoomStatus(update.status);

            const currentUserId = keycloak.tokenParsed?.sub;
            const userIsHost = update.invitedPlayerId !== currentUserId;

            if (update.status === 'READY' && userIsHost) {
                setCanStartMatch(true);
            } else {
                setCanStartMatch(false);
            }

            // IMPORTANT: Set ref for ALL invited players
            if (update.invitedPlayerId && !invitedPlayerName) {
                invitedPlayerIdRef.current = update.invitedPlayerId;
                console.log('✅ Invited player ID ref set to:', invitedPlayerIdRef.current);

                if (update.invitedPlayerId === currentUserId) {
                    setInvitedPlayerName(keycloak.tokenParsed?.preferred_username || "You");
                } else if (update.invitedPlayerId === AI_PLAYER_ID) {
                    setInvitedPlayerName("AI Player");
                    console.log('🤖 AI player detected');
                } else {
                    setInvitedPlayerName("Player 2");
                    console.log('👤 Regular player detected');
                }
            }
        },
        onMatchStarted: (matchId) => {
            console.log('🎮 Match started for:', keycloak.tokenParsed?.preferred_username);
            console.log('🎮 Match ID:', matchId);
            console.log('🎮 Invited player ID from ref:', invitedPlayerIdRef.current);

            const currentUserId = keycloak.tokenParsed?.sub;

            // Check if playing against AI using the ref
            const isAIGame = invitedPlayerIdRef.current === AI_PLAYER_ID;
            console.log('🎮 Is AI game:', isAIGame);

            // Check game type and redirect accordingly
            if (gameDetails?.id === '8496c496-a884-48ed-9bb3-7c3aa50fb8ca') { // Chess
                const redirectUrl = `${config.gameUrls.chess}/match/${matchId}?user=${currentUserId}${isAIGame ? '&ai=true' : ''}`;
                console.log('♟️ Redirecting to Chess:', redirectUrl);
                window.location.href = redirectUrl;
            } else { // Tic-tac-toe or other games
                const redirectUrl = `${config.gameUrls.tictactoe}/match/${matchId}?user=${currentUserId}${isAIGame ? '&ai=true' : ''}`;
                console.log('🎮 Redirecting to:', redirectUrl);
                window.location.href = redirectUrl;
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

                // IMPORTANT: Set ref for invited player on load
                if (gameRoom.invitedPlayerId) {
                    invitedPlayerIdRef.current = gameRoom.invitedPlayerId;
                    console.log('✅ Invited player ID ref set on load to:', invitedPlayerIdRef.current);

                    if (gameRoom.invitedPlayerId === currentUserId) {
                        setInvitedPlayerName(currentUsername);
                    } else if (gameRoom.invitedPlayerId === AI_PLAYER_ID) {
                        setInvitedPlayerName("AI Player");
                        console.log('🤖 AI player detected on load');
                    } else {
                        setInvitedPlayerName("Player 2");
                        console.log('👤 Regular player detected on load');
                    }
                } else {
                    setInvitedPlayerName(undefined);
                }

                const details = await fetchGameById(gameId);
                console.log("Game details fetched:", details);
                setGameDetails(details);

                const library = await getLibrary();

                if (!currentUserId) {
                    throw new Error("User ID not found in Keycloak token");
                }

                try {
                    const history = await getMatchHistory(currentUserId);
                    const filtered = history.filter(m => m.gameId === gameId);
                    setMatchHistory(filtered);
                } catch (e) {
                    console.error("Failed to fetch match history:", e);
                    setMatchHistory([]);
                }

                try {
                    const myLibraryDetails = await getPlayerGameLibraryDetails(
                        currentUserId,
                        gameId
                    );

                    setGameHistory({
                        matchesPlayed: myLibraryDetails.matchesPlayed,
                        gamesWon: myLibraryDetails.gamesWon,
                        gamesLost: myLibraryDetails.gamesLost,
                        gamesDraw: myLibraryDetails.gamesDraw,
                        lastPlayedAt: myLibraryDetails.lastPlayedAt,
                        totalPlaytimeMinutes: myLibraryDetails.totalMinutes
                    });
                } catch (e) {
                    setGameHistory({
                        matchesPlayed: 0,
                        gamesWon: 0,
                        gamesLost: 0,
                        gamesDraw: 0,
                        lastPlayedAt: null,
                        totalPlaytimeMinutes: 0
                    });
                }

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
        if (!gameRoomId || !gameDetails) return;

        try {

            if (gameDetails.id === '8496c496-a884-48ed-9bb3-7c3aa50fb8ca') {
                console.log("Chess game - redirecting..");
                window.location.href = 'http://localhost:3333';
                return;
            }

            console.log("🎮 Host starting match for game room:", gameRoomId);
            console.log("🎮 Current invited player ID from ref:", invitedPlayerIdRef.current);

            await finalizeRoom(gameRoomId);
            console.log("✅ Game room finalized, waiting for WebSocket redirect...");

        } catch (error) {
            console.error("❌ Failed to start match:", error);
            alert("Failed to start match. Please try again.");
        }
    };

    const handleCompare = async (friendId: string) => {
        if (!gameDetails?.id) return;

        const friend = friendsList.find(f => f.id === friendId);
        setCompareFriendName(friend?.name ?? "Friend");

        setCompareOpen(true);
        setCompareLoading(true);
        setCompareFriendStats(null);

        try {
            const data = await getPlayerGameLibraryDetails(friendId, gameDetails.id);

            setCompareFriendStats({
                matchesPlayed: data.matchesPlayed ?? 0,
                gamesWon: data.gamesWon ?? 0,
                gamesLost: data.gamesLost ?? 0,
                gamesDraw: data.gamesDraw ?? 0
            });
        } catch (e) {
            console.error("Failed to fetch friend stats:", e);
            setCompareFriendStats({
                matchesPlayed: 0,
                gamesWon: 0,
                gamesLost: 0,
                gamesDraw: 0
            });
        } finally {
            setCompareLoading(false);
        }
    };

    const handleToggleFavorite = async () => {
        setIsFavourite(!isFavourite);
        console.log("Toggle favorite not implemented in backend yet");
    };

    const handlePlayVsAI = async () => {
        if (!gameRoomId) return;

        try {
            console.log("🤖 Setting up AI game...");

            await acceptAsAI(gameRoomId);

            console.log("✅ AI accepted! Room is ready.");

        } catch (error) {
            console.error("❌ Failed to setup AI game:", error);
            alert("Failed to start AI game. Please try again.");
        }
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
                                    gameDetails.id === '8496c496-a884-48ed-9bb3-7c3aa50fb8ca'
                                        ? 'Start Match'
                                        : gameRoomStatus === 'WAITING'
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
                                    invitedPlayerName={invitedPlayerName}
                                    onAcceptInvitation={!isHost ? handleAcceptInvitation : undefined}
                                    onRejectInvitation={!isHost ? handleRejectInvitation : undefined}
                                    onPlayVsAI={isHost ? handlePlayVsAI : undefined}
                                    onInviteFriend={isHost ? () => {} : undefined}
                                    gameRoomId={gameRoomId}
                                />
                            </Box>
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <GameRules rules={gameDetails.rules || "No rules provided yet."} />
                        </Box>

                        {gameHistory ? (
                            <Box sx={{ mb: 2 }}>
                                <GameStats
                                    stats={gameHistory}
                                    friends={friendsList.map(f => ({ id: f.id, name: f.name }))}
                                    onCompare={handleCompare}
                                    compareDisabled={compareLoading}
                                />
                            </Box>
                        ) : (
                            <Alert severity="info" sx={{ mb: 4 }}>
                                Loading game history...
                            </Alert>
                        )}

                        <Box sx={{ mb: 2 }}>
                            <MatchHistory
                                matches={matchHistory}
                                currentUserId={keycloak.tokenParsed?.sub || ""}
                            />
                        </Box>

                        <GameStatsCompare
                            open={compareOpen}
                            onClose={() => setCompareOpen(false)}
                            gameName={gameDetails.name}
                            youName={keycloak.tokenParsed?.preferred_username || "You"}
                            friendName={compareFriendName}
                            you={{
                                matchesPlayed: gameHistory?.matchesPlayed ?? 0,
                                gamesWon: gameHistory?.gamesWon ?? 0,
                                gamesLost: gameHistory?.gamesLost ?? 0,
                                gamesDraw: gameHistory?.gamesDraw ?? 0
                            }}
                            friend={compareFriendStats}
                            loading={compareLoading}
                        />
                    </Container>
                </Box>
            </Box>
        </>
    );
}