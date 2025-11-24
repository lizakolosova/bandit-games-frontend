import { Box, Typography } from "@mui/material";

export default function GameRules({ rules }: { rules: string }) {
    return (
        <Box sx={{ mt: 2, p: 2, borderRadius: 2, backgroundColor: "background.paper" }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
                Game Rules
            </Typography>

            <Typography variant="body2" color="text.secondary">
                {rules}
            </Typography>
        </Box>
    );
}
