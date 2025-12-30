// service/paymentService.ts
import { getApiClient } from "./api";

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

export interface PaymentVerificationResponse {
    status: string;
}

export async function initiatePayment(
    playerId: string,
    gameId: string
): Promise<PurchaseGameResponse> {
    const client = getApiClient();
    const resp = await client.post<PurchaseGameResponse>(
        "/payments/initiate-purchase",
        { playerId, gameId }
    );
    return resp.data;
}

export async function verifyPayment(paymentIntentId: string): Promise<boolean> {
    const client = getApiClient();
    try {
        const resp = await client.get<PaymentVerificationResponse>(
            `/payments/verify/${paymentIntentId}`
        );
        return resp.data.status === 'succeeded';
    } catch (error) {
        console.error('Payment verification failed:', error);
        return false;
    }
}