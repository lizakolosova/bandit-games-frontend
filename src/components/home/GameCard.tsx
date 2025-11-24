import type { GameDto } from "../../model/Game";
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Chip,
    Stack
} from "@mui/material";

export default function GameCard({ game }: { game: GameDto }) {
    return (
        <Card
            sx={{
                maxWidth: 975,
                margin: "20px auto",
                display: "flex",
                borderRadius: 2,
                boxShadow: 3,
                overflow: 'hidden',
                '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-2px)',
                    transition: 'all 0.3s ease-in-out'
                }
            }}
        >
            {/* Left side - image */}
            <CardMedia
                component="img"
                sx={{
                    width: 616,
                    height: 350,
                    borderRadius: (theme) => theme.shape.borderRadius,
                }}
                image={game.pictureUrl || '/placeholder-game.png'}
                alt={game.name}
            />

            {/* Right side - content */}
            <Box sx={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                minWidth: 0
            }}>
                <CardContent sx={{
                    flex: "1 0 auto",
                    p: 3,
                    minWidth: 0,
                    width: '100%',
                    boxSizing: 'border-box'
                }}>
                    {/* Title */}
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <Typography
                            variant="h5"
                            component="h2"
                            sx={{
                                fontWeight: "bold",
                                mr: 1,
                                wordWrap: 'break-word'
                            }}
                        >
                            {game.name}
                        </Typography>
                    </Box>

                    {/* Category/Genre */}
                    {game.category && (
                        <Chip
                            label={game.category}
                            color="secondary"
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2 }}
                        />
                    )}

                    {/* Average playtime */}
                    {game.averageMinutes && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2 }}
                        >
                            Average playtime: {game.averageMinutes} minutes
                        </Typography>
                    )}

                    {/* Additional tags - placeholder for now */}
                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                        <Chip label="Multiplayer" size="small" variant="outlined" />
                    </Stack>
                </CardContent>
            </Box>
        </Card>
    );
}