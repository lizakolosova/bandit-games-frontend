
import type { Game } from "../model/Game";
import { mockGames } from "./mockGames";


// This needs to be replaced for the backend yannis
export async function fetchGames(): Promise<Game[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockGames), 300);
    });
}

export async function fetchGameById(id: number): Promise<Game | undefined> {
    return new Promise(resolve => {
        setTimeout(() => resolve(mockGames.find(g => g.id === id)), 300);
    });
}
