import { AppBar, Toolbar, Box, Button, Typography, Container } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext"; // Update import

const linkSx = {
    color: "white",
    textDecoration: "none",
    px: 2,
    py: 1,
    borderRadius: 2,
    "&.active": {
        backgroundColor: "rgba(255,255,255,0.15)",
    },
    "&:hover": {
        backgroundColor: "rgba(255,255,255,0.12)",
    },
};

export default function AdminNavbar() {
    const { keycloak } = useAuth(); // Use your custom hook
    const navigate = useNavigate();

    return (
        <AppBar
            position="static"
            sx={{
                background: "linear-gradient(135deg, #6a1b9a, #8e24aa)",
                boxShadow: 2,
            }}
        >
            <Container maxWidth="xl">
                <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            Admin Panel
                        </Typography>

                        <Box sx={{ display: "flex", gap: 1 }}>
                            <Box component={NavLink} to="http://localhost:7777" sx={linkSx as any}>
                                Approve
                            </Box>
                            <Box component={NavLink} to="/" sx={linkSx as any}>
                                Analysis
                            </Box>
                        </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            {keycloak?.tokenParsed?.preferred_username ?? "admin"}
                        </Typography>

                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => {
                                keycloak?.logout();
                                navigate("/");
                            }}
                        >
                            Logout
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}