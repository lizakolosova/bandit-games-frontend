import { Box, Avatar, Typography, Paper } from "@mui/material";
import { SmartToy, Person } from "@mui/icons-material";
import type { ChatMessageProps } from "./Types";

const ChatMessage = ({ message }: ChatMessageProps) => {
    const isUser = message.role === "user";

    const formatTime = (date: Date) =>
        date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });

    return (
        <Box
            sx={{
                display: "flex",
                gap: 1.5,
                mb: 2,
                flexDirection: isUser ? "row-reverse" : "row",
                alignItems: "flex-start",
            }}
        >
            <Avatar
                sx={{
                    width: 32,
                    height: 32,
                    bgcolor: isUser ? "primary.main" : "background.paper",
                    border: isUser
                        ? "none"
                        : "1px solid rgba(255, 255, 255, 0.1)",
                }}
            >
                {isUser ? (
                    <Person sx={{ fontSize: 18 }} />
                ) : (
                    <SmartToy
                        sx={{ fontSize: 18, color: "primary.main" }}
                    />
                )}
            </Avatar>

            <Box sx={{ maxWidth: "75%" }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 1.5,
                        bgcolor: isUser ? "primary.main" : "background.paper",
                        borderRadius: 2,
                        border: isUser
                            ? "none"
                            : "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                >
                    <Typography
                        variant="body2"
                        sx={{
                            color: isUser ? "white" : "text.primary",
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                        }}
                    >
                        {message.content}
                    </Typography>
                </Paper>

                <Typography
                    variant="caption"
                    sx={{
                        display: "block",
                        mt: 0.5,
                        px: 1,
                        color: "text.secondary",
                        fontSize: "0.7rem",
                    }}
                >
                    {formatTime(message.timestamp)}
                </Typography>
            </Box>
        </Box>
    );
};

export default ChatMessage;
