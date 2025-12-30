

import { useEffect, useMemo, useState } from "react";
import { Box, Container, Typography, Card, CardContent, CardActions, Button, Alert, Chip } from "@mui/material";
import AdminNavbar from "../../components/admin/AdminNavbar";
import { fetchGames, approveGame } from "../../services/gameService";
import type { GameDto } from "../../model/Game";

export default function AdminApprovePage() {
    const [games, setGames] = useState<GameDto[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [busyId, setBusyId] = useState<string | null>(null);

    async function load() {
        setError(null);
        try {
            const data = await fetchGames();
            setGames(data);
        } catch (e: any) {
            setError(e?.message ?? "Failed to load games");
        }
    }

    useEffect(() => {
        load();
    }, []);

    const pending = useMemo(
        () => games.filter((g) => g.approved === false),
        [games]
    );

    async function handleApprove(id: string) {
        setBusyId(id);
        setError(null);
        try {
            await approveGame(id);
            await load();
        } catch (e: any) {
            setError(e?.message ?? "Failed to approve game");
        } finally {
            setBusyId(null);
        }
    }

    return (
        <>
            <AdminNavbar />

            <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4 }}>
                <Container maxWidth="md">
                    <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
                        Approve Games
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Games registered by developers appear here for approval before they become visible to players.
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {error}
                        </Alert>
                    )}

                    {pending.length === 0 ? (
                        <Alert severity="info">No games waiting for approval.</Alert>
                    ) : (
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            {pending.map((g) => (
                                <Card key={g.id}>
                                    <CardContent>
                                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                                            <Box>
                                                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                    {g.name}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {g.category ?? "No category"}
                                                </Typography>
                                            </Box>

                                            <Chip
                                                label={g.approved ? "Approved" : "Pending"}
                                                color={g.approved ? "success" : "warning"}
                                                variant="outlined"
                                            />
                                        </Box>
                                    </CardContent>

                                    <CardActions sx={{ justifyContent: "flex-end", px: 2, pb: 2 }}>
                                        <Button
                                            variant="contained"
                                            onClick={() => handleApprove(g.id)}
                                            disabled={busyId === g.id}
                                        >
                                            {busyId === g.id ? "Approving..." : "Approve"}
                                        </Button>
                                    </CardActions>
                                </Card>
                            ))}
                        </Box>
                    )}
                </Container>
            </Box>
        </>
    );
}


