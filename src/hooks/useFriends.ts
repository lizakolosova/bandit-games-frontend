import { useQuery } from "@tanstack/react-query";
import { getFriends } from "../services/playerService";
import type { FriendDto } from "../model/Game";
import type { Friend } from "../model/Friend";

export function useFriends() {
    return useQuery<Friend[], Error>(['friends'], async () => {
        const friendsData: FriendDto[] = await getFriends();
        return friendsData.map(f => ({
            id: parseInt(f.friendId) || 0,
            name: f.username,
            avatar: f.pictureUrl,
            status: 'offline'
        })) as Friend[];
    });
}
