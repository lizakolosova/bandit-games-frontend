import { useParams } from "react-router-dom";
import GamePage from "../../pages/GamePage";
import {useGameRoomWebSocket} from "../../hooks/useGameRoomWebSocket.ts";

export function GamePageWrapper() {
    const { id: gameRoomId } = useParams<{ id: string }>();
    useGameRoomWebSocket({ gameRoomId: gameRoomId ?? "" });
    return <GamePage gameRoomId={gameRoomId ?? ""} />;
}
