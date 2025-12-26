import {useParams} from "react-router-dom";
import {useGameRoomWebSocket} from "../../hooks/useGameRoomWebSocket.ts";
import GameReadyPage from "../../pages/GameReadyPage";

export function GameReadyPageWrapper() {
    const { id: gameRoomId } = useParams<{ id: string }>();
    useGameRoomWebSocket({ gameRoomId: gameRoomId ?? "" });
    return <GameReadyPage gameRoomId={gameRoomId ?? ""} />;
}