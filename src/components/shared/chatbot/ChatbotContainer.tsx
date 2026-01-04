// src/components/shared/chatbot/ChatbotContainer.tsx

import { useState } from 'react';
import ChatBot from "./Chatbot.tsx";
import ChatbotButton from "./ChatbotButton.tsx";

export const ChatbotContainer = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <>
            <ChatbotButton toggle={handleToggle} isOpen={isOpen} />  {/* Changed onClick to toggle */}
            <ChatBot open={isOpen} />
        </>
    );
};