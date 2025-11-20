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
import type { Game } from '../../model/Game';

interface GameReadySidebarProps {
    games: Game[];
    onGameSelect: (gameId: number) => void;
    currentGameId?: number;
}

export default function GameReadySidebar({ games, onGameSelect, currentGameId }: GameReadySidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterBy, setFilterBy] = useState('all');

    // Categorize games
    const playingNow = games.find(g => g.id === currentGameId);
    const favorites = games.filter(g => g.isFavourite && g.id !== currentGameId);
    const previouslyPlayed = games
        .filter(g => g.lastPlayed && g.id !== currentGameId && !g.isFavourite)
        .slice(0, 5); // Only show last 5

    // Filter based on search and filter dropdown
    const filterGames = (gameList: Game[]) => {
        return gameList.filter(g =>
            g.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    };

    const getFilteredCategories = () => {
        if (filterBy === 'playing' && playingNow) {
            return { playingNow, previouslyPlayed: [], favorites: [] };
        }
        if (filterBy === 'previous') {
            return { playingNow: undefined, previouslyPlayed: filterGames(previouslyPlayed), favorites: [] };
        }
        if (filterBy === 'favorite') {
            return { playingNow: undefined, previouslyPlayed: [], favorites: filterGames(favorites) };
        }

        // 'all'
        return {
            playingNow, // <-- do NOT filter this
            previouslyPlayed: filterGames(previouslyPlayed),
            favorites: filterGames(favorites)
        };
    };

    console.log("currentGameId:", currentGameId);
    console.log("games:", games);
    console.log("playingNow:", playingNow);

    const { playingNow: filteredPlayingNow, previouslyPlayed: filteredPreviously, favorites: filteredFavorites } = getFilteredCategories();

    const renderGameItem = (game: Game) => (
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
                        <MenuItem value="favorite">Favorites</MenuItem>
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

                {/* Favorites */}
                {filteredFavorites.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                            sx={{ mb: 1, fontWeight: 'bold', px: 1 }}
                        >
                            Favorites
                        </Typography>
                        <List sx={{ p: 0 }}>
                            {filteredFavorites.map(renderGameItem)}
                        </List>
                    </Box>
                )}

                {/* Empty state */}
                {!filteredPlayingNow && filteredPreviously.length === 0 && filteredFavorites.length === 0 && (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 4 }}>
                        No games found
                    </Typography>
                )}
            </Box>
        </Drawer>
    );
}