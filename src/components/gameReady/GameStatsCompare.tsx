
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    Divider,
    CircularProgress
} from "@mui/material";

export type CompareStats = {
    matchesPlayed: number;
    gamesWon: number;
    gamesLost: number;
    gamesDraw: number;
};

type Props = {
    open: boolean;
    onClose: () => void;

    gameName: string;

    youName: string;
    friendName: string;

    you: CompareStats | null;
    friend: CompareStats | null;

    loading?: boolean;
};

function winRate(s: CompareStats) {
    return s.matchesPlayed > 0 ? Math.round((s.gamesWon / s.matchesPlayed) * 100) : 0;
}

function Row({ label, left, right }: { label: string; left: number; right: number }) {
    return (
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, py: 1 }}>
            <Typography variant="body2" color="text.secondary">{label}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>{left}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>{right}</Typography>
        </Box>
    );
}

export default function GameStatsCompare({
                                                     open,
                                                     onClose,
                                                     gameName,
                                                     youName,
                                                     friendName,
                                                     you,
                                                     friend,
                                                     loading = false
                                                 }: Props) {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle sx={{ fontWeight: 800 }}>
                Compare statistics — {gameName}
            </DialogTitle>

            <DialogContent>
                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <>
                        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, mb: 1 }}>
                            <Typography variant="caption" color="text.secondary" />
                            <Typography variant="caption" sx={{ fontWeight: 800 }}>{youName}</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 800 }}>{friendName}</Typography>
                        </Box>

                        <Divider sx={{ mb: 1 }} />

                        <Row label="Matches played" left={you?.matchesPlayed ?? 0} right={friend?.matchesPlayed ?? 0} />
                        <Row label="Won" left={you?.gamesWon ?? 0} right={friend?.gamesWon ?? 0} />
                        <Row label="Lost" left={you?.gamesLost ?? 0} right={friend?.gamesLost ?? 0} />
                        <Row label="Draw" left={you?.gamesDraw ?? 0} right={friend?.gamesDraw ?? 0} />

                        <Divider sx={{ my: 1 }} />

                        <Row label="Win rate (%)" left={you ? winRate(you) : 0} right={friend ? winRate(friend) : 0} />
                    </>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} variant="contained">Close</Button>
            </DialogActions>
        </Dialog>
    );
}


