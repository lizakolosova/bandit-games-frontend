import { Box, Typography, Button } from "@mui/material";
import { PlayArrow, FavoriteBorder, Favorite, Add, Check } from "@mui/icons-material";

interface Props {
    title: string;
    isFavourite: boolean;
    onToggleFavourite: () => void;
    onPlay: () => void;
    onAddToLibrary?: () => void;
    isInLibrary?: boolean;
}

export default function GameHeader({
                                       title,
                                       isFavourite,
                                       onPlay,
                                       onToggleFavourite,
                                       onAddToLibrary,
                                       isInLibrary = false
                                   }: Props) {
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

                {/* Add to Library Button (only show if not in library yet) */}
                {!isInLibrary && onAddToLibrary && (
                    <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<Add />}
                        sx={{ px: 3, borderRadius: "10px" }}
                        onClick={onAddToLibrary}
                    >
                        Add to Library
                    </Button>
                )}

                {/* In Library Indicator */}
                {isInLibrary && (
                    <Button
                        variant="outlined"
                        color="success"
                        startIcon={<Check />}
                        sx={{ px: 3, borderRadius: "10px" }}
                        disabled
                    >
                        In Library
                    </Button>
                )}

                {/* Favourite Button */}
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={isFavourite ? <Favorite /> : <FavoriteBorder />}
                    sx={{ px: 3, borderRadius: "10px" }}
                    onClick={onToggleFavourite}
                >
                    {isFavourite ? "Favorited" : "Add to favorites"}
                </Button>
            </Box>
        </Box>
    );
}