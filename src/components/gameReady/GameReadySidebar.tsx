import { useState } from 'react';
import {
    Drawer,
    Box,
    TextField,
    InputAdornment,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Typography
} from '@mui/material';
import { Search } from '@mui/icons-material';

// Define the shape this component expects (mapped from backend)
export interface SidebarGame {
    id: string;
    title: string;
    imageUrl?: string;
    isInLibrary?: boolean; // Now means: IS OWNED
    isFavourite?: boolean; // <-- NEW: Is marked as FAVORITE
    lastPlayed?: string;
}

interface GameReadySidebarProps {
    games: SidebarGame[];
    onGameSelect: (gameId: string) => void; // UUID (string)
    currentGameId?: string; // UUID (string)
}

export default function GameReadySidebar({ games, onGameSelect, currentGameId }: GameReadySidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterBy, setFilterBy] = useState('all');

    const ownedGames = games.filter(g => g.isInLibrary);

    const previouslyPlayed = ownedGames // <-- CHANGED: Start from ownedGames
        .filter(g => g.lastPlayed && g.id !== currentGameId) // Filter for games with lastPlayed, exclude current game
        .sort((a, b) => new Date(b.lastPlayed!).getTime() - new Date(a.lastPlayed!).getTime()) // Sort by most recent
        .slice(0, 5);


    const filterGames = (gameList: SidebarGame[]) => {
        return gameList.filter(g =>
            g.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    };

    const getFilteredCategories = () => {
        const playingNowGame = games.find(g => g.id === currentGameId);

        if (filterBy === 'playing' && playingNowGame) {
            return { playingNow: playingNowGame, previouslyPlayed: [], library: [] };
        }
        if (filterBy === 'previous') {
            return { playingNow: undefined, previouslyPlayed: filterGames(previouslyPlayed), library: [] };
        }

        if (filterBy === 'favorite') {
            return {
                playingNow: undefined,
                previouslyPlayed: [],
                library: filterGames(ownedGames)
            };
        }

        return {
            playingNow: playingNowGame,
            previouslyPlayed: filterGames(previouslyPlayed),
            library: filterGames(ownedGames) // <-- CHANGED: Show ALL owned games
        };
    };

    const { playingNow: filteredPlayingNow, previouslyPlayed: filteredPreviously, library: filteredLibrary } = getFilteredCategories();

    const renderGameItem = (game: SidebarGame) => (
        <ListItem
            key={game.id}
            onClick={() => onGameSelect(game.id)}
            sx={{
                mb: 1,
                borderRadius: 2,
                cursor: 'pointer',
                bgcolor: game.id === currentGameId ? 'rgba(106, 27, 154, 0.2)' : 'transparent',
                '&:hover': {
                    bgcolor: 'rgba(106, 27, 154, 0.1)'
                }
            }}
        >
            <ListItemAvatar>
                <Avatar
                    src={game.imageUrl}
                    variant="rounded"
                    sx={{ width: 50, height: 50 }}
                />
            </ListItemAvatar>
            <ListItemText primary={game.title} />
        </ListItem>
    );

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 280,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: 280,
                    boxSizing: 'border-box',
                    bgcolor: 'background.paper',
                    borderRight: '1px solid rgba(255,255,255,0.1)',
                    pt: 2
                },
            }}
        >
            <Box sx={{ px: 2, mb: 3 }}>
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Search games..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{
                        mb: 2,
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '25px',
                        }
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search />
                            </InputAdornment>
                        ),
                    }}
                />

                <FormControl fullWidth size="small">
                    <InputLabel>Filter</InputLabel>
                    <Select
                        value={filterBy}
                        label="Filter"
                        onChange={(e) => setFilterBy(e.target.value)}
                        sx={{ borderRadius: '25px' }}
                    >
                        <MenuItem value="all">All Games</MenuItem>
                        <MenuItem value="playing">Playing Now</MenuItem>
                        <MenuItem value="previous">Previously Played</MenuItem>
                        {/* Renamed the display text for favorites to Library */}
                        <MenuItem value="favorite">In Library</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            <Box sx={{ px: 2, overflowY: 'auto' }}>
                {/* Playing Now */}
                {filteredPlayingNow && (
                    <Box sx={{ mb: 3 }}>
                        <Typography
                            variant="subtitle2"
                            color="secondary.main"
                            sx={{ mb: 1, fontWeight: 'bold', px: 1 }}
                        >
                            Playing Now
                        </Typography>
                        <List sx={{ p: 0 }}>
                            {renderGameItem(filteredPlayingNow)}
                        </List>
                    </Box>
                )}

                {/* Previously Played */}
                {filteredPreviously.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                            sx={{ mb: 1, fontWeight: 'bold', px: 1 }}
                        >
                            Previously Played
                        </Typography>
                        <List sx={{ p: 0 }}>
                            {filteredPreviously.map(renderGameItem)}
                        </List>
                    </Box>
                )}

                {/* Favorites / In Library */}
                {filteredLibrary.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                            sx={{ mb: 1, fontWeight: 'bold', px: 1 }}
                        >
                            In Library
                        </Typography>
                        <List sx={{ p: 0 }}>
                            {filteredLibrary.map(renderGameItem)}
                        </List>
                    </Box>
                )}

                {/* Empty state */}
                {!filteredPlayingNow && filteredPreviously.length === 0 && filteredLibrary.length === 0 && (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 4 }}>
                        No games found
                    </Typography>
                )}
            </Box>
        </Drawer>
    );
}