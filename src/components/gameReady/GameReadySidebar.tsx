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
import type { GameDto } from '../../model/Game';

interface GameReadySidebarProps {
    games: GameDto[];
    onGameSelect: (gameId: string) => void;
    currentGameId?: string;
}

export default function GameReadySidebar({ games, onGameSelect, currentGameId }: GameReadySidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterBy, setFilterBy] = useState('all');

    // Categorize games
    const playingNow = games.find(g => g.id === currentGameId);
    const otherGames = games.filter(g => g.id !== currentGameId);

    // Filter based on search
    const filterGames = (gameList: GameDto[]) => {
        return gameList.filter(g =>
            g.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    };

    const getFilteredCategories = () => {
        if (filterBy === 'playing' && playingNow) {
            return { playingNow, otherGames: [] };
        }

        return {
            playingNow,
            otherGames: filterGames(otherGames)
        };
    };

    const { playingNow: filteredPlayingNow, otherGames: filteredOthers } = getFilteredCategories();

    const renderGameItem = (game: GameDto) => (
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
                    src={game.pictureUrl}
                    variant="rounded"
                    sx={{ width: 50, height: 50 }}
                />
            </ListItemAvatar>
            <ListItemText primary={game.name} />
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

                {/* Other Games */}
                {filteredOthers.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography
                            variant="subtitle2"
                            color="text.secondary"
                            sx={{ mb: 1, fontWeight: 'bold', px: 1 }}
                        >
                            All Games
                        </Typography>
                        <List sx={{ p: 0 }}>
                            {filteredOthers.map(renderGameItem)}
                        </List>
                    </Box>
                )}

                {/* Empty state */}
                {!filteredPlayingNow && filteredOthers.length === 0 && (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 4 }}>
                        No games found
                    </Typography>
                )}
            </Box>
        </Drawer>
    );
}