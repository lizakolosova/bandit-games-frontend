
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
    Chip
} from "@mui/material";
import { useMemo, useState } from "react";
import type { MatchHistoryDto } from "../../model/Game";

type Props = {
    matches: MatchHistoryDto[];
    currentUserId: string;
};

function formatDateTime(value?: string | null): string {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString();
}

function durationMinutes(start?: string | null, end?: string | null): string {
    if (!start || !end) return "—";
    const s = new Date(start);
    const e = new Date(end);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return "—";
    const diffMs = e.getTime() - s.getTime();
    if (diffMs < 0) return "—";
    return `${Math.max(0, Math.round(diffMs / 60000))} min`;
}

function opponentLabel(match: MatchHistoryDto, currentUserId: string) {
    const opp = match.players?.find(p => p !== currentUserId);
    return opp ? "Opponent" : "Opponent";
}

function winnerLabel(match: MatchHistoryDto, currentUserId: string) {
    if (!match.winnerPlayerId) return "—";
    return match.winnerPlayerId === currentUserId ? "You" : "Opponent";
}

export default function MatchHistory({ matches, currentUserId }: Props) {
    const [selectedMatchId, setSelectedMatchId] = useState<string>("");

    const sorted = useMemo(() => {
        // sort newest first by startedAt (fallback empty)
        return [...matches].sort((a, b) => {
            const ta = a.startedAt ? new Date(a.startedAt).getTime() : 0;
            const tb = b.startedAt ? new Date(b.startedAt).getTime() : 0;
            return tb - ta;
        });
    }, [matches]);

    const selectedMatch = useMemo(
        () => sorted.find(m => m.matchId === selectedMatchId) ?? null,
        [sorted, selectedMatchId]
    );

    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="h6">Match History</Typography>
                    <Chip
                        label={`${sorted.length} match${sorted.length === 1 ? "" : "es"}`}
                        variant="outlined"
                    />
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Select a match to view details and outcome.
                </Typography>

                <Divider sx={{ mb: 2 }} />

                <FormControl fullWidth size="small" disabled={sorted.length === 0}>
                    <InputLabel id="match-select-label">Match</InputLabel>
                    <Select
                        labelId="match-select-label"
                        label="Match"
                        value={selectedMatchId}
                        onChange={(e) => setSelectedMatchId(String(e.target.value))}
                    >
                        {sorted.length === 0 ? (
                            <MenuItem value="" disabled>
                                No matches found
                            </MenuItem>
                        ) : (
                            sorted.map((m, idx) => (
                                <MenuItem key={m.matchId} value={m.matchId}>
                                    #{idx + 1} • {m.status} • {formatDateTime(m.startedAt)}
                                </MenuItem>
                            ))
                        )}
                    </Select>
                </FormControl>

                {/* Details panel */}
                <Divider sx={{ my: 2 }} />

                {selectedMatch ? (
                    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Status
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {selectedMatch.status}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Winner
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {winnerLabel(selectedMatch, currentUserId)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Started
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {formatDateTime(selectedMatch.startedAt)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Finished
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {formatDateTime(selectedMatch.finishedAt)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Duration
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {durationMinutes(selectedMatch.startedAt, selectedMatch.finishedAt)}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Opponent
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {opponentLabel(selectedMatch, currentUserId)}
                            </Typography>
                        </Box>
                    </Box>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        Pick a match from the dropdown to see details.
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}


