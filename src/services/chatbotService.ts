import axios from 'axios';
import type { ChatResponse, ChatError } from '../components/shared/chatbot/Types';

// Use relative URL - will go through nginx proxy
const CHATBOT_API_URL = '/chatbot';

export class ChatbotService {
    private static instance: ChatbotService;

    private constructor() {}

    public static getInstance(): ChatbotService {
        if (!ChatbotService.instance) {
            ChatbotService.instance = new ChatbotService();
        }
        return ChatbotService.instance;
    }

    public async sendMessage(question: string): Promise<string> {
        try {
            const response = await axios.post<ChatResponse>(
                `${CHATBOT_API_URL}/query`,
                { question },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000,
                }
            );

            return response.data.answer;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const errorData = error.response?.data as ChatError;
                throw new Error(
                    errorData?.error ||
                    'Failed to get response from chatbot. Please try again.'
                );
            }
            throw new Error('An unexpected error occurred. Please try again.');
        }
    }

    public async checkStatus(): Promise<boolean> {
        try {
            const response = await axios.get(`${CHATBOT_API_URL}/status`, {
                timeout: 5000,
            });
            return response.status === 200;
        } catch {
            return false;
        }
    }
}

export const chatbotService = ChatbotService.getInstance();