import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    Card,
    Container,
    Divider,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";
import { Add, Delete, CheckCircle } from "@mui/icons-material";
import Navbar from "../components/shared/Navbar";
import type { CreateGameRequest, AchievementDefinitionRequest } from "../model/Game";
import { createGame } from "../services/gameService.ts";

type UiAchievement = AchievementDefinitionRequest & { _key: string };

const emptyAchievement = (): UiAchievement => ({
    _key: crypto.randomUUID(),
    name: "",
    description: "",
});

export default function AdminCreateGamePage() {
    const navigate = useNavigate();

    const [form, setForm] = useState<CreateGameRequest>({
        name: "",
        rules: "",
        pictureUrl: "",
        gameUrl: "",
        category: "",
        developedBy: "",
        createdAt: "",
        averageMinutes: 0,
        achievements: [],
    });

    const [uiAchievements, setUiAchievements] = useState<UiAchievement[]>([]);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);  // ← Add this

    const canSubmit = useMemo(() => {
        if (!form.name.trim()) return false;
        if (!form.rules.trim()) return false;
        if (!form.category.trim()) return false;
        if (!form.createdAt.trim()) return false;
        if (Number.isNaN(form.averageMinutes) || form.averageMinutes < 0) return false;

        for (const a of uiAchievements) {
            if (!a.name.trim() || !a.description.trim()) return false;
        }
        return true;
    }, [form, uiAchievements]);

    const setField = <K extends keyof CreateGameRequest>(key: K, value: CreateGameRequest[K]) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const addAchievementRow = () => setUiAchievements((prev) => [...prev, emptyAchievement()]);

    const removeAchievementRow = (key: string) =>
        setUiAchievements((prev) => prev.filter((a) => a._key !== key));

    const updateAchievementRow = (key: string, patch: Partial<AchievementDefinitionRequest>) =>
        setUiAchievements((prev) =>
            prev.map((a) => (a._key === key ? { ...a, ...patch } : a))
        );

    const onSubmit = async () => {
        setError(null);
        setSuccess(false);  // ← Reset success state
        setSubmitting(true);

        try {
            const payload: CreateGameRequest = {
                ...form,
                achievements: uiAchievements.map(({ _key, ...rest }) => rest),
                averageMinutes: Number(form.averageMinutes),
            };

            await createGame(payload);

            // ← Instead of navigating, show success message
            setSuccess(true);

            // Optionally reset the form
            setForm({
                name: "",
                rules: "",
                pictureUrl: "",
                gameUrl: "",
                category: "",
                developedBy: "",
                createdAt: "",
                averageMinutes: 0,
                achievements: [],
            });
            setUiAchievements([]);

        } catch (e: any) {
            setError(e?.response?.data?.message ?? "Failed to create game (check backend logs / network tab).");
        } finally {
            setSubmitting(false);
        }
    };

    // ← Add function to create another game
    const handleCreateAnother = () => {
        setSuccess(false);
    };

    // ← Add function to go back to main page
    const handleGoToMain = () => {
        navigate("/main");
    };

    return (
        <>

            <Navbar />

            <Container sx={{ mt: 4, mb: 6 }}>
                {/* ← Add success message */}
                {success ? (
                    <Card sx={{ p: 4, textAlign: "center" }}>
                        <CheckCircle sx={{ fontSize: 80, color: "success.main", mb: 2 }} />
                        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                            Game Submitted Successfully!
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            Your game has been submitted and is waiting for admin approval.
                            You'll be notified once it's approved and available in the store.
                        </Typography>
                        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
                            <Button
                                variant="outlined"
                                onClick={handleCreateAnother}
                                sx={{ px: 3 }}
                            >
                                Submit Another Game
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleGoToMain}
                                sx={{ px: 3 }}
                            >
                                Go to Store
                            </Button>
                        </Box>
                    </Card>
                ) : (
                    <>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                                Register New Game
                            </Typography>

                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={onSubmit}
                                disabled={!canSubmit || submitting}
                                sx={{ px: 3 }}
                            >
                                {submitting ? "Creating..." : "Create"}
                            </Button>
                        </Box>

                        {error && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {error}
                            </Alert>
                        )}

                        <Card sx={{ p: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                                Game details
                            </Typography>

                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                                    gap: 2,
                                }}
                            >
                                <TextField
                                    label="Name"
                                    value={form.name}
                                    onChange={(e) => setField("name", e.target.value)}
                                    required
                                />

                                <TextField
                                    label="Category"
                                    value={form.category}
                                    onChange={(e) => setField("category", e.target.value)}
                                    required
                                />

                                <TextField
                                    label="Picture URL"
                                    value={form.pictureUrl}
                                    onChange={(e) => setField("pictureUrl", e.target.value)}
                                    placeholder="https://..."
                                />

                                <TextField
                                    label="Game URL"
                                    value={form.gameUrl}
                                    onChange={(e) => setField("gameUrl", e.target.value)}
                                    placeholder="https://..."
                                />

                                <TextField
                                    label="Developed by"
                                    value={form.developedBy}
                                    onChange={(e) => setField("developedBy", e.target.value)}
                                />

                                <TextField
                                    label="Created at"
                                    type="date"
                                    value={form.createdAt}
                                    onChange={(e) => setField("createdAt", e.target.value)}
                                    InputLabelProps={{ shrink: true }}
                                    required
                                />

                                <TextField
                                    label="Average minutes"
                                    type="number"
                                    value={form.averageMinutes}
                                    onChange={(e) => setField("averageMinutes", Number(e.target.value))}
                                    inputProps={{ min: 0 }}
                                    required
                                />

                                <Box sx={{ gridColumn: { xs: "1 / -1" } }}>
                                    <TextField
                                        label="Rules"
                                        value={form.rules}
                                        onChange={(e) => setField("rules", e.target.value)}
                                        multiline
                                        minRows={5}
                                        fullWidth
                                        required
                                    />
                                </Box>
                            </Box>

                            <Divider sx={{ my: 3 }} />

                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                    Achievements
                                </Typography>

                                <Button variant="outlined" startIcon={<Add />} onClick={addAchievementRow}>
                                    Add achievement
                                </Button>
                            </Box>

                            {uiAchievements.length === 0 ? (
                                <Typography variant="body2" color="text.secondary">
                                    No achievements yet. (Optional) Add some to show progress on the game page later.
                                </Typography>
                            ) : (
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                    {uiAchievements.map((a, idx) => (
                                        <Card key={a._key} sx={{ p: 2 }}>
                                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                                                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                                                    Achievement #{idx + 1}
                                                </Typography>

                                                <IconButton onClick={() => removeAchievementRow(a._key)} sx={{ color: "error.main" }}>
                                                    <Delete />
                                                </IconButton>
                                            </Box>

                                            <Box
                                                sx={{
                                                    display: "grid",
                                                    gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" },
                                                    gap: 2,
                                                }}
                                            >
                                                <TextField
                                                    label="Name (e.g. FIRST_WIN)"
                                                    value={a.name}
                                                    onChange={(e) => updateAchievementRow(a._key, { name: e.target.value })}
                                                    required
                                                />
                                                <TextField
                                                    label="Description"
                                                    value={a.description}
                                                    onChange={(e) => updateAchievementRow(a._key, { description: e.target.value })}
                                                    required
                                                />
                                            </Box>
                                        </Card>
                                    ))}
                                </Box>
                            )}
                        </Card>

                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Backend endpoint: <b>POST /api/games</b> (server on port 8081).
                            </Typography>
                        </Box>
                    </>
                )}
            </Container>
            </>
    );
}