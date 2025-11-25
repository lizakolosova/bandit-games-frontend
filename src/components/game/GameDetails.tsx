import { Box, Typography, Chip } from "@mui/material";

import type { GameDetailsDto  } from "../../model/Game";

export default function GameDetails({ game }: { game: GameDetailsDto  }) {

    const formatDate = (dateString?: string) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <Box sx={{ mt: 2, p: 2, borderRadius: 2, display: "flex", flexDirection: "column", gap: 3, backgroundColor: "background.paper" }}>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="body1">
                    We need a game description
                </Typography>
            </Box>

            {/* Release date */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Release date:
                    </Typography>
                    <Typography variant="body1">
                        {formatDate(game.releaseDate)}
                    </Typography>
                </Box>

                {/* Average playtime */}
                {game.averageMinutes && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Average playtime:
                        </Typography>
                        <Typography variant="body1">
                            {game.averageMinutes} minutes
                        </Typography>
                    </Box>
                )}
            </Box>

            {/* Developer */}
            {game.developedBy && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Developed by:
                        </Typography>
                        <Typography variant="body1">{game.developedBy}</Typography>
                    </Box>
                </Box>
            )}

            {/* Achievements */}
            {game.achievements && game.achievements.length > 0 && (
                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Total Achievements:
                    </Typography>
                    <Typography variant="body1">
                        {game.achievements.length}
                    </Typography>
                </Box>
            )}

            {/* Category */}
            {game.category && (
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                    <Chip label={game.category} color="secondary" variant="outlined" />
                </Box>
            )}
        </Box>
    );
}
