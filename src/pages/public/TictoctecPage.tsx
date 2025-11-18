import {Flex, Box, Text, SimpleGrid, VStack, Radio, RadioGroup, Button, HStack, Avatar} from '@chakra-ui/react';
import {RepeatIcon} from "@chakra-ui/icons";

const TictocTec = () => {
    const cells = Array(9).fill(null);

    return (
        <Flex
            minH="100vh" p={8}
            bg="gray.200"
        >
            <Box w="200px" ml={8} mb={600} bg="gray.50" p={8} rounded="xl">
                <Text fontSize="lg" fontWeight="bold" mb={4} color="blue.700">Levels</Text>
                <RadioGroup defaultValue="easy">
                    <VStack align="start" spacing={3}>
                        <Radio value="easy" colorScheme="blue">Easy</Radio>
                        <Radio value="medium" colorScheme="blue">Medium</Radio>
                        <Radio value="hard" colorScheme="blue">Hard</Radio>
                        <Radio value="friend" colorScheme="blue">Friend</Radio>
                        <Radio value="random" colorScheme="blue">Random</Radio>
                    </VStack>
                </RadioGroup>
            </Box>
            <Flex direction="column" alignItems="center" flex="1">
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

                <Text fontSize="4xl" fontWeight="bold" color="blue.700" mb={4}>
                    Let's Play The Tic-Tac-Toe Game!
                </Text>

                <Text fontSize="sm" color="gray.600" maxW="600px" textAlign="center" mb={6}>
                    Players take turns putting their marks in empty squares. The first player to get 3 of her marks
                    in a row (up, down, across, or diagonally) is the winner. When all 9 squares are full, the game
                    is over. If no player has 3 marks in a row, the game ends in a tie.
                </Text>

                <Button
                    leftIcon={<RepeatIcon />}
                    colorScheme="blue"
                    size="lg"
                    mb={8}
                    px={8}
                >
                    Start a new game
                </Button>

                <HStack spacing={8} alignItems="center">
                    <VStack>
                        <Avatar size="lg" name="Liza" />
                        <Text fontWeight="semibold">Player 1</Text>
                        <Text fontSize="sm" color="gray.600">Liza</Text>
                        <Text fontSize="3xl">o</Text>
                        <Box w="10px" h="8px" bg="gray.300" rounded="full" />
                    </VStack>
                    <Box bg="blue.700" p={6} rounded="xl" boxShadow="xl">
                        <SimpleGrid columns={3} spacing={0}>
                            {cells.map((_, index) => (
                                <Box
                                    key={index}
                                    w="120px"
                                    h="120px"
                                    bg={[4, 6].includes(index) ? "purple.200" : "white"}
                                    borderWidth="2px"
                                    borderColor="gray.300"
                                    borderStyle="dashed"
                                    borderTop={index < 3 ? "2px" : "none"}
                                    borderLeft={index % 3 === 0 ? "2px" : "none"}
                                    cursor="pointer"
                                    _hover={{ bg: [4, 6].includes(index) ? "purple.200" : "gray.50" }}
                                />
                            ))}
                        </SimpleGrid>
                    </Box>

                    <VStack>
                        <Text fontSize="sm" color="gray.600" mb={2}>▶ Your Turn</Text>
                        <Avatar size="lg" name="Geetika" />
                        <Text fontWeight="semibold">Player 2</Text>
                        <Text fontSize="sm" color="gray.600">Geetika</Text>
                        <Text fontSize="3xl">✕</Text>
                        <HStack>
                            <Text fontSize="xl" color="gray.400">✕</Text>
                            <Text fontSize="xl" color="gray.400">✕</Text>
                        </HStack>
                    </VStack>
                </HStack>
            </Flex>
        </Flex>
    )
}

export default TictocTec