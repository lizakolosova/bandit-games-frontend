

export interface Game {
    id: number;
    title: string;
    description: string;
    genre: string;
    imageUrl: string;
    isFavourite: boolean;
    price?: number;
    achievementsUnlocked?: number;
    achievementsTotal?: number;
    releaseDate: string;
    lastPlayed?: string;
    madeBy?: string;
    developedBy?: string;
}



