import { useState, useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import type { Message } from "./Types";

export default function ChatbotWindow() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: crypto.randomUUID(),
            role: "assistant",
            content: "Hi! I'm the BanditGames assistant. I can help you with game rules, strategies, and how our ML model works. What would you like to know?",
            timestamp: new Date(),
        },
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Use relative URL - Vite will proxy to localhost:5000
    const BACKEND_URL = "http://localhost:5001";

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        const currentInput = input;
        setInput("");
        setLoading(true);

        try {
            const res = await fetch(`${BACKEND_URL}/chatbot/query`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ question: currentInput }),
            });

            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }

            const data = await res.json();

            if (data.error) {
                throw new Error(data.error);
            }

            const botMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: data.answer || "I received your message but couldn't generate a response.",
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error("Chatbot error:", error);

            const errorMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: error instanceof Error
                    ? `Error: ${error.message}`
                    : "Failed to connect to chatbot service.",
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="chatbot-window">
            <div className="chatbot-header">
                <span>BanditGames Assistant</span>
            </div>

            <div className="chatbot-messages">
                {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                ))}

                {loading && (
                    <div className="chatbot-typing">
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-text">Thinking...</span>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask something..."
                    onKeyDown={handleKeyPress}
                    disabled={loading}
                    aria-label="Chat input"
                />
                <button
                    onClick={sendMessage}
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                >
                    {loading ? "Sending..." : "Send"}
                </button>
            </div>
        </div>
    );
}