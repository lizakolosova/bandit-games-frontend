import { useEffect, useRef } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import type { IMessage } from '@stomp/stompjs';

interface GameRoomStatusUpdate {
    gameRoomId: string;
    status: string;
    invitationStatus: string;
    invitedPlayerId: string | null;
}

interface MatchStartedEvent {
    type: 'MATCH_STARTED';
    gameRoomId: string;
    matchId: string;
}

type GameRoomMessage = GameRoomStatusUpdate | MatchStartedEvent;

interface UseGameRoomWebSocketProps {
    gameRoomId: string;
    onStatusUpdate?: (update: GameRoomStatusUpdate) => void;
    onMatchStarted?: (matchId: string) => void;
}

export function useGameRoomWebSocket({
                                         gameRoomId,
                                         onStatusUpdate,
                                         onMatchStarted
                                     }: UseGameRoomWebSocketProps) {
    const clientRef = useRef<Client | null>(null);
    const onStatusUpdateRef = useRef(onStatusUpdate);
    const onMatchStartedRef = useRef(onMatchStarted);
    const matchStartedRef = useRef(false);

    // Keep refs updated without triggering reconnection
    useEffect(() => {
        onStatusUpdateRef.current = onStatusUpdate;
        onMatchStartedRef.current = onMatchStarted;
    }, [onStatusUpdate, onMatchStarted]);

    useEffect(() => {
        if (!gameRoomId) return;

        // Prevent duplicate connections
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
                        // Prevent duplicate match started events
                        if (matchStartedRef.current) {
                            console.log('⚠️ Ignoring duplicate match started event');
                            return;
                        }

                        console.log('🎮 Match started:', data.matchId);
                        matchStartedRef.current = true;
                        onMatchStartedRef.current?.(data.matchId);
                    } else {
                        console.log('📊 Status update:', data);
                        onStatusUpdateRef.current?.(data as GameRoomStatusUpdate);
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
            matchStartedRef.current = false;
        };
    }, [gameRoomId]);

    return clientRef.current;
}
