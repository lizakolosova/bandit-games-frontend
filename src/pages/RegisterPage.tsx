import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useKeycloak } from "@react-keycloak/web";
import {
    Box,
    Typography,
    TextField,
    Button,
    Stack,
    Alert,
    Paper,
    InputAdornment,
    IconButton
} from "@mui/material";
import { Visibility, VisibilityOff, ArrowBack } from "@mui/icons-material";
import { registerUser } from "../services/playerService.ts";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { keycloak } = useKeycloak();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        pictureUrl: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
        setError(null);
    };

    const validateForm = () => {
        if (!formData.username || !formData.email || !formData.password) {
            setError("All fields are required");
            return false;
        }

        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError("Invalid email format");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        setError(null);

        try {
            // Register the user (creates both Keycloak user and Player entity)
            await registerUser({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                pictureUrl: formData.pictureUrl
            });

            setSuccess(true);

            // Auto-login after successful registration
            setTimeout(() => {
                keycloak.login({
                    redirectUri: window.location.origin + "/main",
                    loginHint: formData.username
                });
            }, 2000);

        } catch (err) {
            setError(err instanceof Error ? err.message : "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #6a1b9a 0%, #7b1fa2 50%, #4a148c 100%)',
                px: 2
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    maxWidth: 450,
                    width: '100%',
                    borderRadius: 3,
                    backgroundColor: 'background.paper'
                }}
            >
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/")}
                    sx={{ mb: 2 }}
                    color="secondary"
                >
                    Back to Login
                </Button>

                <Typography
                    variant="h4"
                    sx={{
                        mb: 1,
                        fontWeight: 'bold',
                        textAlign: 'center',
                        color: 'text.primary'
                    }}
                >
                    Create Account
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3, textAlign: 'center' }}
                >
                    Join <Box component="span" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>Bandit</Box>Games today
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        Registration successful! Redirecting to login...
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Username"
                            fullWidth
                            required
                            value={formData.username}
                            onChange={handleChange("username")}
                            placeholder="Choose a username"
                        />

                        <TextField
                            label="Email"
                            type="email"
                            fullWidth
                            required
                            value={formData.email}
                            onChange={handleChange("email")}
                            placeholder="your.email@example.com"
                        />

                        <TextField
                            label="Profile Picture URL"
                            fullWidth
                            value={formData.pictureUrl}
                            onChange={handleChange("pictureUrl")}
                            placeholder="https://example.com/your-picture.jpg (optional)"
                        />

                        <TextField
                            label="Password"
                            type={showPassword ? "text" : "password"}
                            fullWidth
                            required
                            value={formData.password}
                            onChange={handleChange("password")}
                            placeholder="At least 8 characters"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            color="secondary"
                            size="large"
                            fullWidth
                            disabled={loading}
                            sx={{
                                py: 1.5,
                                fontSize: '1rem',
                                fontWeight: 'bold',
                                mt: 2,
                                color: '#000'
                            }}
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </Button>
                    </Stack>
                </form>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 3, textAlign: 'center' }}
                >
                    Already have an account?{' '}
                    <Button
                        variant="text"
                        color="secondary"
                        onClick={() => navigate("/")}
                        sx={{ textTransform: 'none', fontWeight: 'bold' }}
                    >
                        Login here
                    </Button>
                </Typography>
            </Paper>
        </Box>
    );
}