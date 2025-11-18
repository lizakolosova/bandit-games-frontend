import  {useContext, useState} from 'react';
import {
    Box,
    Flex,
    Text,
    Button,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    Modal, ModalBody, VStack
} from '@chakra-ui/react';



import { COLORS } from '../../constants/colors.ts';
import SecurityContext from "../../context/SecurityContext.ts";


const AuthPage = () => {

    const { login, register} = useContext(SecurityContext);
    const [isPlayerOpen, setIsPlayerOpen] = useState(false);

    return (
        <Flex
            direction="column"
            align="center"
            justify="center"
            minH="100vh"
            gap={4}
            bgImage="url('https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amF0OTR2cjA0NXZpNzQwbXh1N25nOGFtMHJpc2hpZTZuZzVzNjVpNyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KR6oPQEm1P1Bn94sPS/giphy.gif')"
            bgSize="cover"
            bgPosition="center"
            bgRepeat="no-repeat"
        >
            <Text fontSize="6xl" fontWeight="bold" color={COLORS.litlleMilk}>Welcome banditGame</Text>
        <Box>
            <Button bg={COLORS.litlleMilk} onClick={() => setIsPlayerOpen(true)}>Player Auth Button</Button>
        </Box>

            {/* Player Modal */}
            <Modal isOpen={isPlayerOpen} onClose={() => setIsPlayerOpen(false)} isCentered>
                <ModalOverlay />
                <ModalContent bg={COLORS.darkOliveGreen}>
                    <ModalHeader color={COLORS.litlleMilk}>Player</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody pb={6}>
                        <VStack spacing={4}>
                            <Button w="full" bg={COLORS.litlleMilk} onClick={login}>
                                Login
                            </Button>
                            <Button w="full" bg={COLORS.darkbruin} color="white" onClick={register}>
                                Register
                            </Button>
                        </VStack>
                    </ModalBody>
                </ModalContent>
            </Modal>


        </Flex>
    )
}

export default AuthPage;