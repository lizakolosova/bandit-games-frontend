import {
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button
} from "@mui/material";
import { useState } from "react";

export type GameHistoryStats = {
    matchesPlayed: number;
    gamesWon: number;
    gamesLost: number;
    gamesDraw: number;
    lastPlayedAt?: string | null;
    totalPlaytimeMinutes?: number;
};

export type GameHistoryFriendOption = {
    id: string;
    name: string;
};

type Props = {
    stats: GameHistoryStats;

    // ✅ add these:
    friends: GameHistoryFriendOption[];
    onCompare: (friendId: string) => void;

    // optional: disable compare while loading
    compareDisabled?: boolean;
};

function safeNumber(n: unknown): number {
    return typeof n === "number" && Number.isFinite(n) ? n : 0;
}

function formatDateTime(value?: string | null): string {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString();
}

export default function GameStats({
                                        stats,
                                        friends,
                                        onCompare,
                                        compareDisabled = false
                                    }: Props) {
    const matchesPlayed = safeNumber(stats.matchesPlayed);
    const won = safeNumber(stats.gamesWon);
    const lost = safeNumber(stats.gamesLost);
    const draw = safeNumber(stats.gamesDraw);

    const winRate = matchesPlayed > 0 ? Math.round((won / matchesPlayed) * 100) : 0;

    // ✅ new: selected friend
    const [selectedFriendId, setSelectedFriendId] = useState<string>("");

    const canCompare =
        !compareDisabled && selectedFriendId.length > 0 && friends.length > 0;

    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardContent>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1,
                        gap: 2
                    }}
                >
                    <Typography variant="h6">Game Statistics</Typography>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Your performance summary for this game.
                </Typography>

                <Divider sx={{ mb: 2 }} />

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(5, 0.5fr)" },
                        gap: 2
                    }}
                >
                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Matches played
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 200 }}>
                            {matchesPlayed}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Won
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 200 }}>
                            {won}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Lost
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 200 }}>
                            {lost}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Draw
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 200 }}>
                            {draw}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Win Rate
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 200 }}>
                            {winRate}%
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Last played
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {formatDateTime(stats.lastPlayedAt)}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="text.secondary">
                            Total playtime
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {safeNumber(stats.totalPlaytimeMinutes)} min
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, flexWrap: "wrap" }}>
                    <FormControl size="small" sx={{ minWidth: 220 }} disabled={friends.length === 0}>
                        <InputLabel id="friend-compare-label">Friend</InputLabel>
                        <Select
                            labelId="friend-compare-label"
                            label="Friend"
                            value={selectedFriendId}
                            onChange={(e) => setSelectedFriendId(String(e.target.value))}
                        >
                            {friends.length === 0 ? (
                                <MenuItem value="" disabled>
                                    No friends available
                                </MenuItem>
                            ) : (
                                friends.map((f) => (
                                    <MenuItem key={f.id} value={f.id}>
                                        {f.name}
                                    </MenuItem>
                                ))
                            )}
                        </Select>
                    </FormControl>

                    <Button
                        variant="contained"
                        disabled={!canCompare}
                        onClick={() => onCompare(selectedFriendId)}
                    >
                        Compare
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}
