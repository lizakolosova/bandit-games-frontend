import { useEffect, useRef } from 'react';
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

    useEffect(() => {
        if (!userId) return; // no user, no subscription

        const client = new Client({
            webSocketFactory: () => new SockJS('http://localhost:8081/ws'),
            reconnectDelay: 5000,
            onConnect: () => {
                console.log('🔔 Connected to invitation WebSocket');

                client.subscribe(`/topic/invitations/${userId}`, (message) => {
                    const invitation: InvitationMessage = JSON.parse(message.body);
                    console.log('📨 Invitation received:', invitation);
                    onInvitationReceived(invitation);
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
    }, [userId, onInvitationReceived]);
}