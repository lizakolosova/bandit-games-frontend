import { useState } from "react";
import { Box, IconButton } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

import GameCard2 from "../home/GameCard2";
import type { GameDto  } from "../../model/Game";

export default function GameCarousel({ games }: { games: GameDto [] }) {

    const [index, setIndex] = useState(0);

    const next = () =>
        setIndex((i) => (i + 3 >= games.length ? 0 : i + 3));

    const prev = () =>
        setIndex((i) => (i === 0 ? Math.max(0, games.length - 3) : i - 3));

    const visible = games.slice(index, index + 3);

    return (
        <Box sx={{ mt: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>

            <IconButton onClick={prev} sx={{ mx: 2 }}>
                <ChevronLeft fontSize="large" />
            </IconButton>

            <Box sx={{ display: "flex", gap: 2 }}>
                {visible.map((g) => (
                    <GameCard2 key={g.id} game={g} />
                ))}
            </Box>

            <IconButton onClick={next} sx={{ mx: 2 }}>
                <ChevronRight fontSize="large" />
            </IconButton>
        </Box>
    );
}
