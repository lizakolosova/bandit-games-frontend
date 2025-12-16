
import { useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import keycloak from '../context/keycloak';

interface InvitationMessage {
    recipientId: string;
    gameRoomId: string;
    hostPlayerId: string;
}

interface UseInvitationWebSocketProps {
    onInvitationReceived: (invitation: InvitationMessage) => void;
}

export function useInvitationWebSocket({ onInvitationReceived }: UseInvitationWebSocketProps) {
    const clientRef = useRef<Client | null>(null);

    useEffect(() => {
        const userId = keycloak.tokenParsed?.sub;
        if (!userId) return;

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
            if (clientRef.current) {
                clientRef.current.deactivate();
            }
        };
    }, [onInvitationReceived]);
}

