import { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem, TextField, InputAdornment, Avatar, Box, Container } from '@mui/material';
import { KeyboardArrowDown, Search, Person, ExitToApp } from '@mui/icons-material';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

import { useKeycloak } from "@react-keycloak/web";
import { hasRole } from "../../context/roles";

export default function Navbar() {

    const [filtersAnchor, setFiltersAnchor] = useState<null | HTMLElement>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const { keycloak, isAuthenticated } = useAuth();

    const { keycloak } = useKeycloak();
    const isAdmin = hasRole(keycloak, "ADMIN");


    const handleMenuOpen = (setter: React.Dispatch<React.SetStateAction<null | HTMLElement>>) =>
        (event: React.MouseEvent<HTMLElement>) => {
            setter(event.currentTarget);
        };

    const handleMenuClose = (setter: React.Dispatch<React.SetStateAction<null | HTMLElement>>) =>
        () => {
            setter(null);
        };

    const navigate = useNavigate();

    return (
        <AppBar
            position="static"
            sx={{
                background: (theme) => theme.palette.gradient.navbar,
                boxShadow: 3
            }}
        >
            <Container maxWidth="xl">
                <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
                    {/* Logo/Brand */}
                    <Typography
                        variant="h5"
                        component="div"
                        sx={{
                            fontWeight: 'bold',
                            flexShrink: 0
                        }}
                    >
                        <Box component="span" sx={{ color: '#ffd700' }}>Bandit</Box>
                        <Box component="span" sx={{ color: 'white' }}>Games</Box>
                    </Typography>

                    {/* Navigation Buttons with Dropdowns */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
                        {/* Store */}
                        <Button
                            color="inherit"
                            onClick={() => navigate(`/main`)}
                            sx={{ textTransform: 'none', fontSize: '1rem' }}
                        >
                            Store
                        </Button>

                        {/* Library */}
                        <Button
                            color="inherit"
                            onClick={() => navigate(`/library`)}
                            sx={{ textTransform: 'none', fontSize: '1rem' }}
                        >
                            Library
                        </Button>

                        {/* Friends */}
                        <Button
                            color="inherit"
                            onClick={() => navigate(`/friends`)}
                            sx={{ textTransform: 'none', fontSize: '1rem' }}
                        >
                            Friends
                        </Button>

                        <Button
                            color="inherit"
                            onClick={() => navigate(`/games/new`)}
                            sx={{ textTransform: 'none', fontSize: '1rem' }}
                        >
                            Add new Game
                        </Button>

                        {isAdmin && (
                            <Button
                                color="inherit"
                                onClick={() => navigate("/admin/approve")}
                                sx={{ textTransform: 'none', fontSize: '1rem' }}
                            >
                                Admin
                            </Button>
                        )}

                        {/* Filters */}
                        <Button
                            color="inherit"
                            endIcon={<KeyboardArrowDown />}
                            onClick={handleMenuOpen(setFiltersAnchor)}
                            sx={{ textTransform: 'none', fontSize: '1rem' }}
                        >
                            Filters
                        </Button>
                        <Menu
                            anchorEl={filtersAnchor}
                            open={Boolean(filtersAnchor)}
                            onClose={handleMenuClose(setFiltersAnchor)}
                            sx={{ mt: 1 }}
                        >
                            <MenuItem onClick={handleMenuClose(setFiltersAnchor)}>Option 1</MenuItem>
                            <MenuItem onClick={handleMenuClose(setFiltersAnchor)}>Option 2</MenuItem>
                        </Menu>
                    </Box>

                    {/* Search Bar and Username */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        {/* Search Bar */}
                        <TextField
                            variant="outlined"
                            size="small"
                            placeholder="Search games..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            sx={{
                                display: { xs: 'none', sm: 'block' },
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                    borderRadius: '25px',
                                    color: 'white',
                                    '& fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.3)',
                                    },
                                    '&:hover fieldset': {
                                        borderColor: 'rgba(255, 255, 255, 0.5)',
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#ffd700',
                                    },
                                },
                                '& .MuiOutlinedInput-input': {
                                    color: 'white',
                                    '&::placeholder': {
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        opacity: 1,
                                    },
                                },
                                width: '250px'
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {/* Username with Avatar */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                px: 2,
                                py: 0.5,
                                borderRadius: '25px',
                                cursor: 'pointer',
                                '&:hover': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                                },
                                transition: 'background-color 0.2s'
                            }}
                        >
                            <Avatar sx={{ width: 32, height: 32, bgcolor: '#ffd700' }}>
                                <Person sx={{ color: '#6a1b9a' }} />
                            </Avatar>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                {isAuthenticated
                                    ? keycloak.tokenParsed?.preferred_username
                                    : "Guest"}
                            </Typography>

                            {isAuthenticated && (
                                <ExitToApp
                                    sx={{
                                        color: '#ffd700',
                                        cursor: 'pointer',
                                        ml: 1,
                                        '&:hover': { color: '#fff' },
                                    }}
                                    onClick={() => keycloak.logout()}
                                />
                            )}

                        </Box>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
