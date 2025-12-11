import { useEffect } from "react";
import { useKeycloak } from "@react-keycloak/web";
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography } from "@mui/material";

export default function LandingPage() {
    const { keycloak } = useKeycloak();
    const navigate = useNavigate();

    useEffect(() => {
        if (keycloak?.authenticated) {
            navigate("/main");
        }
    }, [keycloak, navigate]);

    const handleLogin = () => {
        keycloak.login({ redirectUri: window.location.origin + "/main" });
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
                Sign in for Free
            </Button>

        </Box>
    );
}
