import { useEffect, useRef } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import type { IMessage } from '@stomp/stompjs';
import { useQueryClient } from '@tanstack/react-query';

export interface GameRoomStatusUpdate {
    gameRoomId: string;
    status: string;
    invitationStatus: string;
    invitedPlayerId: string | null;
}

export interface MatchStartedEvent {
    type: 'MATCH_STARTED';
    gameRoomId: string;
    matchId: string;
}

type GameRoomMessage = GameRoomStatusUpdate | MatchStartedEvent;

interface UseGameRoomWebSocketProps {
    gameRoomId: string;
}

export function useGameRoomWebSocket({ gameRoomId }: UseGameRoomWebSocketProps) {
    const clientRef = useRef<Client | null>(null);
    const queryClient = useQueryClient();

    useEffect(() => {
        if (!gameRoomId) return;

        if (clientRef.current?.connected) {
            console.log('Already connected, skipping...');
            return;
        }

        console.log('🔌 Connecting to game room:', gameRoomId);

        // Use local backend in dev, nginx proxy in production
        const wsUrl = import.meta.env.DEV
            ? 'http://localhost:8081/ws'
            : '/api/ws';

        const socket = new SockJS(wsUrl);

        const client = new Client({
            webSocketFactory: () => socket as any,
            debug: (str) => console.log('[STOMP]', str),
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
        });

        client.onConnect = () => {
            console.log('✅ Connected to game room:', gameRoomId);

            client.subscribe(`/topic/game-rooms/${gameRoomId}`, (message: IMessage) => {
                try {
                    const data: GameRoomMessage = JSON.parse(message.body);
                    console.log('📨 Received message:', data);

                    if ('type' in data && data.type === 'MATCH_STARTED') {
                        console.log('🎮 Match started:', data.matchId);

                        queryClient.setQueryData(['gameRoom', data.gameRoomId], (oldData: any) => ({
                            ...(oldData || {}),
                            matchId: data.matchId,
                            status: 'MATCH_STARTED',
                        }));
                    } else {
                        console.log('📊 Status update:', data);

                        queryClient.setQueryData(['gameRoom', (data as GameRoomStatusUpdate).gameRoomId], data);
                    }
                } catch (error) {
                    console.error('Failed to parse WebSocket message:', error);
                }
            });
        };

        client.onStompError = (frame) => {
            console.error('❌ STOMP error:', frame.headers['message']);
            console.error('Details:', frame.body);
        };

        client.activate();
        clientRef.current = client;

        return () => {
            console.log('🔌 Disconnecting WebSocket');
            client.deactivate();
            clientRef.current = null;
        };
    }, [gameRoomId, queryClient]);

    return clientRef.current;
}
