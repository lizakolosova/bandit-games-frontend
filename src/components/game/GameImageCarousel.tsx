import { Box, CardMedia } from "@mui/material";

export default function GameImageCarousel({ images }: { images: string[] }) {
    return (
        <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden" }}>
            <CardMedia
                component="img"
                image={images[0]}
                height="450"
                sx={{ objectFit: "cover" }}
            />
        </Box>
    );
}
