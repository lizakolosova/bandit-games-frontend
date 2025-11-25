import axios from 'axios';

const BACKEND_URL = 'http://127.0.0.1:5000';

// Type definitions matching your Python serialize_state() response
export interface GameState {
    board: (string | null)[];
    current_player: string;
    move_number: number;
    is_finished: boolean;
    winner: string | null;
    legal_moves: number[];
}

// Type for /api/move response
export interface MoveResponse {
    success: boolean;
    state: GameState;
    error?: string;
}

// GET /api/state
export const getState = async (): Promise<GameState> => {
    const response = await axios.get<GameState>(`${BACKEND_URL}/api/state`, {
        //                                     ^ Fixed: parenthesis + backtick
        withCredentials: true
    });
    return response.data;
};

// POST /api/move with { index: number }
export const makeMove = async (index: number): Promise<MoveResponse> => {
    const response = await axios.post<MoveResponse>(
        `${BACKEND_URL}/api/move`,
        { index },
        { withCredentials: true }
    );
    return response.data;
};

// POST /api/reset
export const resetGame = async (level: string): Promise<GameState> => {
    const response = await axios.post<GameState>(
        `${BACKEND_URL}/api/reset`,
        { level },
        { withCredentials: true }
    );
    return response.data;
};
