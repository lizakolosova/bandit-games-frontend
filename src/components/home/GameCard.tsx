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
            {/* left side - where the image */}
            <CardMedia
                component="img"
                sx={{
                    width: 616,
                    height: 350,
                    borderRadius: (theme) => theme.shape.borderRadius,
                }}
                image={game.pictureUrl}
                alt={game.name}
            />

            {/* right side - where the content is*/}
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

                    {/* Description - Not available from backend, will need to be added later */}
                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{
                            mb: 2,
                            wordWrap: 'break-word',
                            overflowWrap: 'break-word',
                            width: '100%'
                        }}
                    >
                        {/* Description will be added to backend later */}
                        {"Description coming soon..."}
                    </Typography>

                    {/* Genre tag */}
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
                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                        {game.averageMinutes && (
                            <Chip
                                label={`~${game.averageMinutes} min`}
                                size="small"
                                variant="outlined"
                            />
                        )}
                        {/* Additional tags - can be added based on backend data later */}
                    </Stack>
                </CardContent>
            </Box>
        </Card>
    );
}