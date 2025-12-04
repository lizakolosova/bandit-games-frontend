import { Box, Typography, Chip } from "@mui/material";
import type { GameDetailsDto, LibraryGameDetailsDto } from "../../model/Game";

interface Props {
    game: GameDetailsDto;
    libraryDetails?: LibraryGameDetailsDto | null;
}

export default function GameDetails({ game, libraryDetails }: Props) {
    return (
        <Box sx={{ mt: 2, p: 2, borderRadius: 2, display: "flex", flexDirection: "column", gap: 3, backgroundColor: "background.paper" }}>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="body1">
                    {/* Description will be added to backend later */}
                    {"Description coming soon..."}
                </Typography>
            </Box>

            {/* Release date + Last Played */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {game.releaseDate && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Release date:
                        </Typography>
                        <Typography variant="body1">{game.releaseDate}</Typography>
                    </Box>
                )}

                {libraryDetails?.lastPlayedAt && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Last played:
                        </Typography>
                        <Typography variant="body1">
                            {new Date(libraryDetails.lastPlayedAt).toLocaleDateString()}
                        </Typography>
                    </Box>
                )}

                {libraryDetails?.totalMinutes !== undefined && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Total playtime:
                        </Typography>
                        <Typography variant="body1">
                            {libraryDetails.totalMinutes} minutes
                        </Typography>
                    </Box>
                )}
            </Box>

            {/* Developed by */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {game.developedBy && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Made by:
                        </Typography>
                        <Typography variant="body1">{game.developedBy}</Typography>
                    </Box>
                )}

                {/* Made by field not available from backend - can be added later */}
                {game.developedBy && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Developed by:
                        </Typography>
                        <Typography variant="body1">{game.developedBy}</Typography>
                    </Box>
                )}

            </Box>

            {/* Achievements */}
            {game.achievements && game.achievements.length > 0 && (
                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Achievements:
                    </Typography>
                    <Typography variant="body1">
                        {libraryDetails?.unlockedCount || 0}/{game.achievements.length}
                    </Typography>
                </Box>
            )}

            {/* Average playtime */}
            {game.averageMinutes && (
                <Box sx={{ display: "flex", gap: 1, alignItems: "baseline" }}>
                    <Typography variant="subtitle2" color="text.secondary">
                        Average playtime:
                    </Typography>
                    <Typography variant="body1">{game.averageMinutes} minutes</Typography>
                </Box>
            )}

            {/* Genre */}
            {game.category && (
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                    <Chip label={game.category} color="secondary" variant="outlined" />
                </Box>
            )}

        </Box>
    );
}