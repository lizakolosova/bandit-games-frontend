import { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    RadioGroup,
    FormControlLabel,
    Radio,
    Button,
    Stack,
    Avatar
} from "@mui/material";
import ReplayIcon from "@mui/icons-material/Replay";
import { getState, makeMove, resetGame, type GameState } from '../../services/tictactecService.ts';

const TictocTec = () => {
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedLevel, setSelectedLevel] = useState<string>("easy");

    // Load initial state on mount
    useEffect(() => {
        loadGameState();
    }, []);

    const loadGameState = async (): Promise<void> => {
        try {
            setLoading(true);
            const state = await getState();
            setGameState(state);
        } finally {
            setLoading(false);
        }
    };

    const handleMove = async (index: number): Promise<void> => {
        if (!gameState || gameState.is_finished || gameState.board[index] !== null) return;

        try {
            const result = await makeMove(index);
            if (result.success) setGameState(result.state);
        } catch (err) {
            console.error(err);
        }
    };

    const handleReset = async (): Promise<void> => {
        try {
            setLoading(true);
            const state = await resetGame(selectedLevel);
            setGameState(state);
        } finally {
            setLoading(false);
        }
    };

    const countMoves = (player: string): number =>
        gameState?.board.filter(cell => cell === player).length || 0;

    if (!gameState) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "grey.200"
                }}
            >
                <Typography fontSize="xl">Loading game...</Typography>
            </Box>
        );
    }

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
                <Typography variant="h6" fontWeight="bold" color="white" mb={2}>
                    Levels
                </Typography>

                <RadioGroup
                    value={selectedLevel}
                    onChange={e => {
                        setSelectedLevel(e.target.value);
                        handleReset(); // reset the game immediately on difficulty change
                    }}
                >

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
                {/* LOGO */}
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
                    Players take turns putting their marks in empty squares. The first player to get 3 of her marks
                    in a row (up, down, across, or diagonally) is the winner. When all 9 squares are full, the game
                    is over. If no player has 3 marks in a row, the game ends in a tie.
                </Typography>

                {/* RESET BUTTON */}
                <Button
                    startIcon={<ReplayIcon />}
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{ mb: 4, px: 4 }}
                    onClick={handleReset}
                    disabled={loading}
                >
                    Start a new game
                </Button>

                {/* Players and Board */}
                <Stack direction="row" spacing={6} alignItems="center">
                    {/* PLAYER 1 */}
                    <Stack alignItems="center">
                        <Avatar sx={{ width: 56, height: 56 }}>O</Avatar>
                        <Typography fontWeight="600">Player 1</Typography>
                        <Typography variant="body2" color="grey.600">O</Typography>
                        <Typography variant="h3" color="purple.500">○</Typography>
                        <Stack direction="row">
                            {Array(countMoves('O')).fill(null).map((_, i) => (
                                <Typography key={i} fontSize="xl" color="purple.400">○</Typography>
                            ))}
                        </Stack>
                        {gameState.current_player === 'O' && !gameState.is_finished && (
                            <Box
                                sx={{
                                    width: 10,
                                    height: 8,
                                    bgcolor: "purple.500",
                                    borderRadius: "50%",
                                }}
                            />
                        )}
                    </Stack>

                    {/* BOARD */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 120px)",
                            gridTemplateRows: "repeat(3, 120px)",
                            border: "2px solid grey",
                            borderRadius: 3,
                            boxShadow: 4,
                            backgroundColor: "white"
                        }}
                    >
                        {gameState.board.map((cell, index) => (
                            <Box
                                key={index}
                                sx={{
                                    width: "120px",
                                    height: "120px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRight: (index + 1) % 3 !== 0 ? "2px dashed grey" : "none",
                                    borderBottom: index < 6 ? "2px dashed grey" : "none",
                                    cursor: cell || gameState.is_finished ? "not-allowed" : "pointer",
                                    "&:hover": {
                                        backgroundColor: cell || gameState.is_finished ? undefined : "grey.100",
                                        transform: cell || gameState.is_finished ? undefined : "scale(1.05)"
                                    },
                                    transition: "all 0.2s",
                                    fontSize: "5xl",
                                    fontWeight: "bold",
                                    color: cell === 'X' ? "blue" : "purple"
                                }}
                                onClick={() => handleMove(index)}
                            >
                                {cell === 'X' ? '✕' : cell === 'O' ? '○' : ''}
                            </Box>
                        ))}
                    </Box>

                    {/* PLAYER 2 */}
                    <Stack alignItems="center">
                        {gameState.current_player === 'X' && !gameState.is_finished && (
                            <Typography fontSize="sm" color="blue.600" mb={1} fontWeight="bold">
                                ▶ Your Turn
                            </Typography>
                        )}
                        <Avatar sx={{ width: 56, height: 56, bgcolor: "blue.500" }}>X</Avatar>
                        <Typography fontWeight="semibold">Player 2</Typography>
                        <Typography variant="body2" color="grey.600">X</Typography>
                        <Typography variant="h3" color="blue.500">✕</Typography>
                        <Stack direction="row">
                            {Array(countMoves('X')).fill(null).map((_, i) => (
                                <Typography key={i} fontSize="xl" color="blue.400">✕</Typography>
                            ))}
                        </Stack>
                        {gameState.current_player === 'X' && !gameState.is_finished && (
                            <Box
                                sx={{
                                    width: 10,
                                    height: 8,
                                    bgcolor: "blue.500",
                                    borderRadius: "50%",
                                }}
                            />
                        )}

                    </Stack>
                </Stack>

                {/* Move Number */}
                <Typography mt={6} fontSize="lg" color="gray.600">
                    Move Number: <Typography component="span" fontWeight="bold">{gameState.move_number}</Typography>
                </Typography>

                {/* Winner Display */}
                {gameState.is_finished && (
                    <Box mt={4} p={2} bgcolor="green.100" borderRadius={2} border="2px solid green">
                        <Typography fontSize="xl" fontWeight="bold" color="green.700">
                            {gameState.winner === 'Draw'
                                ? "🤝 It's a Draw!"
                                : `🎉 Player ${gameState.winner} Wins!`}
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default TictocTec;
