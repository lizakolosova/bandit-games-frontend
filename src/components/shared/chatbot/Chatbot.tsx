// src/components/shared/chatbot/Chatbot.tsx

import { useState } from "react";
import ChatbotButton from "./ChatbotButton";
import ChatbotWindow from "./ChatbotWindow";
import "./Chatbot.css";

interface ChatbotProps {
    open?: boolean;  // Make it optional
}

export default function Chatbot({ open: externalOpen }: ChatbotProps) {
    const [internalOpen, setInternalOpen] = useState(false);
    const open = externalOpen ?? internalOpen;  // Use external if provided

    return (
        <>
            {open && <ChatbotWindow />}
            <ChatbotButton isOpen={open} toggle={() => setInternalOpen(!internalOpen)} />
        </>
    );
}