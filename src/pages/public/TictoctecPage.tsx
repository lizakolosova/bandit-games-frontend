import {
    Box,
    Typography,
    RadioGroup,
    FormControlLabel,
    Radio,
    Button,
    Stack,
    Avatar,
    Grid,
} from "@mui/material";
import ReplayIcon from "@mui/icons-material/Replay";

const TictocTec = () => {
    const cells = Array(9).fill(null);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                p: 4,
                display: "flex",
                backgroundColor: "grey.200",
            }}
        >
            {/* LEFT SIDE – LEVELS */}
            <Box
                sx={{
                    width: "200px",
                    ml: 4,
                    mb: "600px",
                    backgroundColor: "black",
                    p: 4,
                    borderRadius: 3,
                }}
            >
                <Typography variant="h6" fontWeight="bold" color="primary.dark" mb={2}>
                    Levels
                </Typography>

                <RadioGroup defaultValue="easy">
                    <Stack spacing={1.5}>
                        <FormControlLabel value="easy" control={<Radio />} label="Easy" />
                        <FormControlLabel value="medium" control={<Radio />} label="Medium" />
                        <FormControlLabel value="hard" control={<Radio />} label="Hard" />
                        <FormControlLabel value="friend" control={<Radio />} label="Friend" />
                        <FormControlLabel value="random" control={<Radio />} label="Random" />
                    </Stack>
                </RadioGroup>
            </Box>

            {/* MAIN CONTENT */}
            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
                {/* COLORFUL CIRCLE */}
                <Box
                    sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 3,
                        backgroundImage:
                            "linear-gradient(to right, #FDE047, #F9A8D4, #93C5FD)",
                    }}
                >
                    <Typography
                        variant="body2"
                        fontWeight="bold"
                        color="white"
                        align="center"
                    >
                        TIC<br />TAC<br />TOE
                    </Typography>
                </Box>

                {/* TITLE */}
                <Typography variant="h3" fontWeight="bold" color="primary.dark" mb={2}>
                    Let's Play The Tic-Tac-Toe Game!
                </Typography>

                {/* DESCRIPTION */}
                <Typography
                    variant="body2"
                    color="grey.600"
                    textAlign="center"
                    maxWidth="600px"
                    mb={4}
                >
                    Players take turns putting their marks in empty squares.
                    The first player to get 3 of their marks in a row (up, down,
                    across, or diagonally) is the winner. When all 9 squares are full,
                    the game is over. If no player has 3 marks in a row, the game ends in a tie.
                </Typography>

                {/* NEW GAME BUTTON */}
                <Button
                    startIcon={<ReplayIcon />}
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{ mb: 4, px: 4 }}
                >
                    Start a new game
                </Button>

                {/* THREE COLUMNS: PLAYER1 — BOARD — PLAYER2 */}
                <Stack direction="row" spacing={6} alignItems="center">
                    {/* PLAYER 1 */}
                    <Stack alignItems="center">
                        <Avatar sx={{ width: 56, height: 56 }}>L</Avatar>
                        <Typography fontWeight="600">Player 1</Typography>
                        <Typography variant="body2" color="grey.600">Liza</Typography>
                        <Typography variant="h3">o</Typography>
                        <Box
                            sx={{
                                width: "10px",
                                height: "8px",
                                backgroundColor: "grey.300",
                                borderRadius: "50%",
                            }}
                        />
                    </Stack>

                    {/* BOARD */}
                    <Box
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            backgroundColor: "primary.dark",
                            boxShadow: 4,
                        }}
                    >
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 120px)",
                                gridTemplateRows: "repeat(3, 120px)",
                                border: "2px solid grey",
                                backgroundColor: "primary.dark",
                                borderRadius: 3,
                                boxShadow: 4,
                            }}
                        >
                            {cells.map((_, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        width: "120px",
                                        height: "120px",
                                        backgroundColor:
                                            index === 4 || index === 6 ? "purple.200" : "white",
                                        borderRight: (index + 1) % 3 !== 0 ? "2px dashed grey" : "none",
                                        borderBottom: index < 6 ? "2px dashed grey" : "none",
                                        cursor: "pointer",
                                        "&:hover": {
                                            backgroundColor:
                                                index === 4 || index === 6 ? "purple.200" : "grey.100",
                                        },
                                    }}
                                />
                            ))}
                        </Box>

                    </Box>

                    {/* PLAYER 2 */}
                    <Stack alignItems="center">
                        <Typography variant="body2" color="grey.600" mb={1}>
                            ▶ Your Turn
                        </Typography>
                        <Avatar sx={{ width: 56, height: 56 }}>G</Avatar>
                        <Typography fontWeight="600">Player 2</Typography>
                        <Typography variant="body2" color="grey.600">Geetika</Typography>
                        <Typography variant="h3">✕</Typography>

                        <Stack direction="row" spacing={1}>
                            <Typography variant="h5" color="grey.400">✕</Typography>
                            <Typography variant="h5" color="grey.400">✕</Typography>
                        </Stack>
                    </Stack>
                </Stack>
            </Box>
        </Box>
    );
};

export default TictocTec;
