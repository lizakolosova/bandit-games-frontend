import { useParams } from "react-router-dom";
import GameReadyPage from "../../pages/GameReadyPage";

export function GameReadyPageWrapper() {
    const { id: gameRoomId } = useParams<{ id: string }>();
    return <GameReadyPage gameRoomId={gameRoomId ?? ""} />;
}