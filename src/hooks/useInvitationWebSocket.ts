import { useEffect, useRef} from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

interface InvitationMessage {
    recipientId: string;
    gameRoomId: string;
    hostPlayerId: string;
}

interface UseInvitationWebSocketProps {
    userId: string | null;
    onInvitationReceived: (invitation: InvitationMessage) => void;
}

export function useInvitationWebSocket({ userId, onInvitationReceived }: UseInvitationWebSocketProps) {
    const clientRef = useRef<Client | null>(null);
    const callbackRef = useRef(onInvitationReceived);

    // Keep callback ref up to date without triggering effect
    useEffect(() => {
        callbackRef.current = onInvitationReceived;
    }, [onInvitationReceived]);

    useEffect(() => {
        if (!userId) return;

        const client = new Client({
            webSocketFactory: () => new SockJS('http://localhost:9090/ws'),
            reconnectDelay: 5000,
            onConnect: () => {
                console.log('🔔 Connected to invitation WebSocket');

                client.subscribe(`/topic/invitations/${userId}`, (message) => {
                    const invitation: InvitationMessage = JSON.parse(message.body);
                    console.log('📨 Invitation received:', invitation);
                    // Use the ref to always get the latest callback
                    callbackRef.current(invitation);
                });
            },
            onStompError: (frame) => {
                console.error('WebSocket error:', frame);
            }
        });

        client.activate();
        clientRef.current = client;

        return () => {
            clientRef.current?.deactivate();
        };
    }, [userId]); // Only depend on userId now
}