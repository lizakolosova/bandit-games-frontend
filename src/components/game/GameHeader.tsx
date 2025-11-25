import { Box, Typography, Button } from "@mui/material";
import { PlayArrow, FavoriteBorder, Favorite } from "@mui/icons-material";

interface Props {
    title: string;
    isFavourite: boolean;
    onToggleFavourite: () => void;
    onPlay: () => void;
}

export default function GameHeader({ title, isFavourite, onToggleFavourite, onPlay }: Props) {

    return (
        <Box sx={{ mt: 2 }}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    flexWrap: "wrap"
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
                    startIcon={isFavourite ? <Favorite /> : <FavoriteBorder />}
                    sx={{ px: 3, borderRadius: "10px" }}
                    onClick={onToggleFavourite}
                >
                    {isFavourite ? 'Remove from favorites' : 'Add to favorites'}
                </Button>
            </Box>
        </Box>
    );
}