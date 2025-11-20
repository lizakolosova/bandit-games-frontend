import { Box, Typography, Chip } from "@mui/material";
import type { Game } from "../../model/Game";

export default function GameDetails({ game }: { game: Game }) {
    return (
        <Box sx={{ mt: 2, p: 2, borderRadius: 2, display: "flex", flexDirection: "column", gap: 3, backgroundColor: "background.paper" }}>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="body1">
                    {game.description}
                </Typography>
            </Box>

            {/* Release date + Last Played */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Release date:
                    </Typography>
                    <Typography variant="body1">{game.releaseDate}</Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Last played:
                    </Typography>
                    <Typography variant="body1">{game.lastPlayed}</Typography>
                </Box>
            </Box>

            {/* Made by + Developed by */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Made by:
                    </Typography>
                    <Typography variant="body1">{game.madeBy}</Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Developed by:
                    </Typography>
                    <Typography variant="body1">{game.developedBy}</Typography>
                </Box>
            </Box>

            {/* Achievements */}
            <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                <Typography variant="subtitle2" color="text.secondary">
                    Achievements:
                </Typography>
                <Typography variant="body1">
                    {game.achievementsUnlocked}/{game.achievementsTotal}
                </Typography>
            </Box>

            {/* Genre */}
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Chip label={game.genre} color="secondary" variant="outlined" />
            </Box>

        </Box>
    );
}
