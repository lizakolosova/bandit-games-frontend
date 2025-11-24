import type { GameDto } from "../../model/Game";
import {
    Card,
    CardMedia,
    Typography,
    Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function GameCard2({ game }: { game: GameDto }) {
    const navigate = useNavigate();

    return (
        <Card
            onClick={() => navigate(`/games/${game.id}`)}
            sx={{
                width: 280,
                height: 350,
                margin: "10px",
                position: "relative",
                borderRadius: 2,
                boxShadow: 2,
                overflow: "hidden",
                cursor: "pointer",
                '&:hover': {
                    boxShadow: 3,
                    transform: 'translateY(-2px)',
                    transition: 'all 0.3s ease-in-out'
                }
            }}
        >
            {/* Full card image */}
            <CardMedia
                component="img"
                sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                }}
                image={game.pictureUrl || '/placeholder-game.png'}
                alt={game.name}
            />

            {/* Bottom overlay with game name */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
                    color: "white",
                    p: 2,
                    pt: 4
                }}
            >
                <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                        fontWeight: "bold",
                        textAlign: "center",
                        textShadow: "1px 1px 2px rgba(0,0,0,0.8)",
                        fontSize: "1.1rem",
                        lineHeight: 1.2
                    }}
                >
                    {game.name}
                </Typography>
            </Box>
        </Card>
    );
}