import { useEffect } from "react";
import { useAuth } from "../auth/AuthContext.tsx";
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography } from "@mui/material";

export default function LandingPage() {
    const { keycloak, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/main");
        }
    }, [isAuthenticated, navigate]);

    const handleLogin = () => {
        keycloak.login({ redirectUri: `${window.location.origin}/main` });
    };

    const handleRegister = () => {
        navigate("/register");
    };

    return (
        <Box sx={{ textAlign: "center", mt: 10 }}>
            <Typography variant="h3" gutterBottom>
                Welcome to Bandit Games
            </Typography>
            <Button variant="contained" color="primary" onClick={handleLogin}>
                Login
            </Button>
            <Button variant="contained" color="primary" onClick={handleRegister}>
                Sign up for Free
            </Button>

        </Box>
    );
}
