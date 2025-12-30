// src/components/shared/ChatBot/ChatBotContainer.tsx

import { useState } from 'react';
import { ChatBot } from './Chatbot.tsx';
import { ChatbotButton } from './ChatbotButton.tsx';

export const ChatbotContainer = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <>
            <ChatbotButton onClick={handleToggle} isOpen={isOpen} />
            <ChatBot open={isOpen} />
        </>
    );
};