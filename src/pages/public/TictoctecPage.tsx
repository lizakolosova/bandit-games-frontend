import { useState, useEffect } from 'react';
import {
    Flex, Box, Text, SimpleGrid, VStack, Radio, RadioGroup,
    Button, HStack, Avatar, useToast
} from '@chakra-ui/react';
import { RepeatIcon } from "@chakra-ui/icons";
import { getState, makeMove, resetGame, type GameState } from '../../services/tictactecService.ts';

const TictocTec = () => {
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedLevel, setSelectedLevel] = useState<string>("easy");
    const toast = useToast();

    // Load initial state on component mount
    useEffect(() => {
        loadGameState();
    }, []);

    const loadGameState = async (): Promise<void> => {
        try {
            setLoading(true);
            const state = await getState();
            setGameState(state);
        } catch (err) {
            toast({
                title: 'Connection Error',
                description: 'Failed to connect to server. Is Flask running on port 5000?',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleMove = async (index: number): Promise<void> => {
        console.log('Attempting move at index:', index);
        console.log('Current game state:', gameState);

        if (!gameState || gameState.is_finished) {
            console.log('Game is finished or no game state');
            return;
        }
        if (gameState.board[index] !== null) {
            console.log('Cell already taken');
            return;
        }

        try {
            console.log('Calling makeMove API...');
            const result = await makeMove(index);
            console.log('API response:', result);

            if (result.success) {
                setGameState(result.state);
                console.log('State updated successfully');

                // Show winner toast
                if (result.state.is_finished) {
                    toast({
                        title: result.state.winner === 'Draw'
                            ? "It's a Draw!"
                            : `Player ${result.state.winner} Wins!`,
                        status: result.state.winner === 'Draw' ? 'info' : 'success',
                        duration: 5000,
                        isClosable: true,
                    });
                }
            } else {
                console.error('Move failed:', result.error);
                toast({
                    title: 'Invalid Move',
                    description: result.error || 'Move failed',
                    status: 'warning',
                    duration: 3000,
                    isClosable: true,
                });
            }
        } catch (err) {
            console.error('Exception during move:', err);
            toast({
                title: 'Error',
                description: 'Failed to make move. Check your connection.',
                status: 'error',
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const handleReset = async (): Promise<void> => {
        try {
            setLoading(true);
            const state = await resetGame(selectedLevel);
            setGameState(state);
            toast({
                title: 'Game Reset',
                description: `New game started (${selectedLevel})`,
                status: 'success',
                duration: 2000,
                isClosable: true,
            });
        } catch (err) {
            toast({
                title: 'Error',
                description: 'Failed to reset game',
                status: 'error',
                duration: 3000,
                isClosable: true,
            });
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    // Count X's and O's on the board
    const countMoves = (player: string): number => {
        return gameState?.board.filter(cell => cell === player).length || 0;
    };

    if (!gameState) {
        return (
            <Flex minH="100vh" alignItems="center" justifyContent="center" bg="gray.200">
                <Text fontSize="xl">Loading game...</Text>
            </Flex>
        );
    }

    return (
        <Flex minH="100vh" p={8} bg="gray.200">
            {/* Levels Sidebar */}
            <Box w="200px" ml={8} mb={600} bg="gray.50" p={8} rounded="xl">
                <Text fontSize="lg" fontWeight="bold" mb={4} color="blue.700">
                    Levels
                </Text>
                <RadioGroup value={selectedLevel} onChange={setSelectedLevel}>
                    <VStack align="start" spacing={3}>
                        <Radio value="easy" colorScheme="blue">Easy</Radio>
                        <Radio value="medium" colorScheme="blue">Medium</Radio>
                        <Radio value="hard" colorScheme="blue">Hard</Radio>
                        <Radio value="friend" colorScheme="blue">Friend</Radio>
                        <Radio value="random" colorScheme="blue">Random</Radio>
                    </VStack>
                </RadioGroup>
            </Box>

            {/* Main Game Area */}
            <Flex direction="column" alignItems="center" flex="1">
                {/* Logo */}
                <Box
                    bg="gradient-to-r"
                    bgGradient="linear(to-r, yellow.300, pink.300, blue.300)"
                    w="80px"
                    h="80px"
                    rounded="full"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={6}
                >
                    <Text fontSize="sm" fontWeight="bold" color="white" textAlign="center">
                        TIC<br/>TAC<br/>TOE
                    </Text>
                </Box>

                {/* Title */}
                <Text fontSize="4xl" fontWeight="bold" color="blue.700" mb={4}>
                    Let's Play The Tic-Tac-Toe Game!
                </Text>

                {/* Instructions */}
                <Text fontSize="sm" color="gray.600" maxW="600px" textAlign="center" mb={6}>
                    Players take turns putting their marks in empty squares. The first player to get 3 of her marks
                    in a row (up, down, across, or diagonally) is the winner. When all 9 squares are full, the game
                    is over. If no player has 3 marks in a row, the game ends in a tie.
                </Text>

                {/* Reset Button */}
                <Button
                    leftIcon={<RepeatIcon />}
                    colorScheme="blue"
                    size="lg"
                    mb={8}
                    px={8}
                    onClick={handleReset}
                    isLoading={loading}
                >
                    Start a new game
                </Button>

                {/* Game Status */}
                {gameState.is_finished && (
                    <Box
                        mb={4}
                        p={4}
                        bg="green.100"
                        rounded="lg"
                        borderWidth="2px"
                        borderColor="green.500"
                    >
                        <Text fontSize="xl" fontWeight="bold" color="green.700">
                            {gameState.winner === 'Draw'
                                ? "🤝 It's a Draw!"
                                : `🎉 Player ${gameState.winner} Wins!`}
                        </Text>
                    </Box>
                )}

                {/* Players and Board */}
                <HStack spacing={8} alignItems="center">
                    {/* Player 1 (O) */}
                    <VStack>
                        <Avatar size="lg" name="Player O" bg="purple.500" />
                        <Text fontWeight="semibold">Player 1</Text>
                        <Text fontSize="sm" color="gray.600">O</Text>
                        <Text fontSize="3xl" color="purple.500">○</Text>
                        <HStack>
                            {Array(countMoves('O')).fill(null).map((_, i) => (
                                <Text key={i} fontSize="xl" color="purple.400">○</Text>
                            ))}
                        </HStack>
                        {gameState.current_player === 'O' && !gameState.is_finished && (
                            <Box w="10px" h="8px" bg="purple.500" rounded="full" />
                        )}
                    </VStack>

                    {/* Game Board */}
                    <Box bg="blue.700" p={6} rounded="xl" boxShadow="xl">
                        <SimpleGrid columns={3} spacing={0}>
                            {gameState.board.map((cell, index) => (
                                <Box
                                    key={index}
                                    w="120px"
                                    h="120px"
                                    bg={cell ? "blue.100" : "white"}
                                    borderWidth="2px"
                                    borderColor="gray.300"
                                    borderStyle="dashed"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    cursor={cell || gameState.is_finished ? "not-allowed" : "pointer"}
                                    onClick={() => handleMove(index)}
                                    _hover={{
                                        bg: cell || gameState.is_finished ? undefined : "gray.50",
                                        transform: cell || gameState.is_finished ? undefined : "scale(1.05)"
                                    }}
                                    transition="all 0.2s"
                                    fontSize="5xl"
                                    fontWeight="bold"
                                    color={cell === 'X' ? 'blue.500' : 'purple.500'}
                                >
                                    {cell === 'X' ? '✕' : cell === 'O' ? '○' : ''}
                                </Box>
                            ))}
                        </SimpleGrid>
                    </Box>

                    {/* Player 2 (X) */}
                    <VStack>
                        {gameState.current_player === 'X' && !gameState.is_finished && (
                            <Text fontSize="sm" color="blue.600" mb={2} fontWeight="bold">
                                ▶ Your Turn
                            </Text>
                        )}
                        <Avatar size="lg" name="Player X" bg="blue.500" />
                        <Text fontWeight="semibold">Player 2</Text>
                        <Text fontSize="sm" color="gray.600">X</Text>
                        <Text fontSize="3xl" color="blue.500">✕</Text>
                        <HStack>
                            {Array(countMoves('X')).fill(null).map((_, i) => (
                                <Text key={i} fontSize="xl" color="blue.400">✕</Text>
                            ))}
                        </HStack>
                        {gameState.current_player === 'X' && !gameState.is_finished && (
                            <Box w="10px" h="8px" bg="blue.500" rounded="full" />
                        )}
                    </VStack>
                </HStack>

                {/* Move Counter */}
                <Text mt={6} fontSize="lg" color="gray.600">
                    Move Number: <Text as="span" fontWeight="bold">{gameState.move_number}</Text>
                </Text>
            </Flex>
        </Flex>
    );
};

export default TictocTec;