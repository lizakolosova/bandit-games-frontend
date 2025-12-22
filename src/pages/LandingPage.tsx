import { useKeycloak } from "@react-keycloak/web";
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography, CircularProgress } from "@mui/material";

export default function LandingPage() {
    const { keycloak, initialized } = useKeycloak();
    const navigate = useNavigate();

    // The useEffect is removed entirely to prevent any "auto-navigation".

    const handleAction = () => {
        if (keycloak?.authenticated) {
            // If the silent check found a session, just enter the app.
            navigate("/main");
        } else {
            // Otherwise, trigger the manual login redirect.
            keycloak.login({ redirectUri: window.location.origin + "/main" });
        }
    };

    const handleRegister = () => {
        navigate("/register");
    };

    // Prevent rendering buttons until Keycloak has finished the 'check-sso'.
    if (!initialized) {
        return (
            <Box sx={{ textAlign: "center", mt: 10 }}>
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>Loading platform...</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ textAlign: "center", mt: 10 }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
                Welcome to Bandit Games
            </Typography>

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={handleAction}
                >
                    {keycloak?.authenticated ? "Enter App" : "Login"}
                </Button>

                {!keycloak?.authenticated && (
                    <Button
                        variant="outlined"
                        color="primary"
                        size="large"
                        onClick={handleRegister}
                    >
                        Sign up for Free
                    </Button>
                )}
            </Box>

            {keycloak?.authenticated && (
                <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
                    Logged in as: {keycloak.tokenParsed?.preferred_username}
                </Typography>
            )}
        </Box>
    );
}