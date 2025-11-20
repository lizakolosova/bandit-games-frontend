import { Box, Typography, Button } from "@mui/material";
import { PlayArrow, FavoriteBorder } from "@mui/icons-material";

interface Props {
    title: string;
    isFavourite: boolean;
    onToggleFavourite: () => void;
    onPlay: () => void;
}

export default function GameHeader({ title, onPlay, onToggleFavourite }: Props) {
    return (
        <Box sx={{ mt: 2 }}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                }}
            >
                {/* Title */}
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                    {title}
                </Typography>

                {/* Play Button */}
                <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<PlayArrow />}
                    sx={{ px: 3, borderRadius: "10px" }}
                    onClick={onPlay}
                >
                    Play
                </Button>

                {/* Favourite Button */}
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={<FavoriteBorder />}
                    sx={{ px: 3, borderRadius: "10px" }}
                    onClick={onToggleFavourite}
                >
                    Add to favorites
                </Button>
            </Box>
        </Box>
    );
}
