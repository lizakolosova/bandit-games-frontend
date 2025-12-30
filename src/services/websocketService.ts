import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import keycloak from '../context/keycloak';
import type { InvitationNotification } from "../model/GameRoom";

let stompClient: Client | null = null;

export function connectWebSocket(
    userId: string,
    onInvitation: (notification: InvitationNotification) => void
) {
    // Use relative path for Vite proxy (dev) or nginx (prod)
    const wsUrl = '/ws';
    const socket = new SockJS(wsUrl);

    stompClient = new Client({
        webSocketFactory: () => socket,
        connectHeaders: {
            Authorization: `Bearer ${keycloak.token}`
        },
        debug: (str) => console.log('STOMP:', str),
        onConnect: () => {
            console.log('WebSocket Connected');
            // Subscribe to personal invitation channel
            stompClient?.subscribe(`/topic/invitations/${userId}`, (message) => {
                const notification = JSON.parse(message.body) as InvitationNotification;
                onInvitation(notification);
            });
        },
        onStompError: (frame) => {
            console.error('STOMP error:', frame);
        }
    });

    stompClient.activate();
}

export function disconnectWebSocket() {
    if (stompClient) {
        stompClient.deactivate();
        stompClient = null;
    }
}