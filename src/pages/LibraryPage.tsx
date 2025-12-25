import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Box, Typography } from '@mui/material';
import { getLibrary } from "../services/playerService";
import { fetchGames } from "../services/gameService";
import type { GameDto, GameLibraryDto } from "../model/Game";
import Navbar from "../components/shared/Navbar";
import GameReadySidebar from "../components/gameReady/GameReadySidebar";
import LibraryGrid from "../components/library/LibraryGrid";

// Combined type for games with library info
type GameWithLibrary = GameDto & {
    favourite?: boolean;
    lastPlayedAt?: string;
    totalPlaytimeMinutes?: number;
    addedAt?: string;
};

export default function LibraryPage() {
    const [games, setGames] = useState<GameWithLibrary[]>([]);
    const [libraryMap, setLibraryMap] = useState<Map<string, GameLibraryDto>>(new Map());
    const navigate = useNavigate();

    useEffect(() => {
        async function loadLibrary() {
            try {
                // Fetch library info (favorite status, playtime, etc.)
                const libraryData: GameLibraryDto[] = await getLibrary();

                // Fetch all games data
                const allGames: GameDto[] = await fetchGames();

                // Create a map of library info by gameId
                const libraryMap = new Map(
                    libraryData.map(lib => [lib.gameId, lib])
                );

                setLibraryMap(libraryMap);

                // Combine game data with library data
                const combinedGames: GameWithLibrary[] = allGames.map(gameDto => {
                    const libraryInfo = libraryMap.get(gameDto.id);
                    return {
                        ...gameDto,
                        favourite: libraryInfo?.favourite ?? false,
                        lastPlayedAt: libraryInfo?.lastPlayedAt ?? undefined,
                        totalPlaytimeMinutes: libraryInfo?.totalPlaytimeMinutes ?? 0,
                        addedAt: libraryInfo?.addedAt
                    };
                });

                setGames(combinedGames);
            } catch (error) {
                console.error("Failed to load library:", error);
            }
        }

        loadLibrary();
    }, []);

    return (
        <>
            <Navbar />

            <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
                <GameReadySidebar
                    games={games.map(g => ({
                        id: g.id,
                        title: g.name,
                        imageUrl: g.pictureUrl,
                        isInLibrary: libraryMap.has(g.id),  // because this page *is* the library
                        isFavourite: g.favourite,
                        lastPlayed: g.lastPlayedAt ?? undefined
                    }))}
                    onGameSelect={(gameId) => navigate(`/games/${gameId}`)}
                />

                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Container maxWidth="xl">
                        <Typography
                            variant="h4"
                            sx={{
                                mb: 4,
                                fontWeight: 'bold',
                                color: 'text.primary'
                            }}
                        >
                            My Library
                        </Typography>

                        <LibraryGrid games={games.filter(g => libraryMap.has(g.id))} />
                    </Container>
                </Box>
            </Box>
        </>
    );
}