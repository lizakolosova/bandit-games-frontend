// service/paymentService.ts

export interface InitiatePurchaseRequest {
    playerId: string;
    gameId: string;
}

export interface PurchaseGameResponse {
    paymentIntentId: string;
    clientSecret: string;
    amount: number;
    currency: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081';

export async function initiatePayment(
    playerId: string,
    gameId: string
): Promise<PurchaseGameResponse> {
    const response = await fetch(`${API_BASE_URL}/api/payments/initiate-purchase`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for session
        body: JSON.stringify({ playerId, gameId }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Payment initiation failed: ${errorText || response.statusText}`);
    }

    return response.json();
}

export async function verifyPayment(paymentIntentId: string): Promise<boolean> {
    // Optional: Add endpoint to verify payment status
    const response = await fetch(
        `${API_BASE_URL}/api/payments/verify/${paymentIntentId}`,
        {
            credentials: 'include',
        }
    );

    if (!response.ok) {
        return false;
    }

    const data = await response.json();
    return data.status === 'succeeded';
}