// src/components/shared/ChatBot/types.ts

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface ChatBotProps {
    open: boolean;
    onClose: () => void;
}

export interface ChatMessageProps {
    message: Message;
}

export interface ChatBotButtonProps {
    onClick: () => void;
    isOpen: boolean;
}

export interface ChatResponse {
    answer: string;
}

export interface ChatError {
    error: string;
    details?: string;
}