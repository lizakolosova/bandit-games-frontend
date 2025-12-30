import { useNavigate } from "react-router-dom";
import { Button, Box, Typography, CircularProgress } from "@mui/material";
// 1. Import your custom hook instead of the library one
import { useAuth } from "../auth/AuthContext.tsx";

export default function LandingPage() {
    // 2. Use useAuth() and its specific return values
    const { keycloak, isAuthenticated, isInitialized } = useAuth();
    const navigate = useNavigate();

    const handleAction = () => {
        if (isAuthenticated) {
            // If already authenticated via check-sso, go to main
            navigate("/main");
        } else {
            // Otherwise, trigger the manual login redirect
            keycloak.login({ redirectUri: window.location.origin + "/main" });
        }
    };

    const handleRegister = () => {
        // You can use keycloak.register() if configured, or your custom page
        navigate("/register");
    };

    // 3. Use isInitialized to show the loading state
    if (!isInitialized) {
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
                    {isAuthenticated ? "Enter App" : "Login"}
                </Button>

                {!isAuthenticated && (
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

            {isAuthenticated && (
                <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
                    Logged in as: {keycloak.tokenParsed?.preferred_username}
                </Typography>
            )}
        </Box>
    );
}