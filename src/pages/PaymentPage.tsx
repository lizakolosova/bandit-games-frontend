// PaymentPage.tsx

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Container, Alert, CircularProgress, Box, Paper, Typography } from '@mui/material';
import PaymentCard from '../components/payment/PaymentCard';
import { initiatePayment } from '../services/paymentService';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function PaymentPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [paymentDetails, setPaymentDetails] = useState<{
        amount: number;
        currency: string;
    } | null>(null);

    const gameId = searchParams.get('gameId');
    const playerId = searchParams.get('playerId');

    useEffect(() => {
        if (!gameId || !playerId) {
            setError('Missing required parameters: gameId and playerId');
            return;
        }

        handleInitiatePayment();
    }, [gameId, playerId]);

    const handleInitiatePayment = async () => {
        if (!gameId || !playerId) return;

        setLoading(true);
        setError(null);

        try {
            const response = await initiatePayment(playerId, gameId);
            setClientSecret(response.clientSecret);
            setPaymentDetails({
                amount: response.amount,
                currency: response.currency || 'EUR',
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to initiate payment');
        } finally {
            setLoading(false);
        }
    };

    const handleSuccess = () => {
        navigate('/library?payment=success');
    };

    const handleCancel = () => {
        navigate(-1);
    };

    if (loading) {
        return (
            <Container maxWidth="sm" sx={{ mt: 8 }}>
                <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
                    <CircularProgress size={60} />
                    <Typography variant="h6" sx={{ mt: 3 }}>
                        Preparing payment...
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Please wait while we set up your secure payment
                    </Typography>
                </Paper>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="sm" sx={{ mt: 8 }}>
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
                <Box textAlign="center">
                    <Typography variant="body2" color="text.secondary">
                        Please try again or contact support if the problem persists
                    </Typography>
                </Box>
            </Container>
        );
    }

    if (!clientSecret || !paymentDetails) {
        return null;
    }

    const options = {
        clientSecret,
        appearance: {
            theme: 'stripe' as const,
        },
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
            {paymentDetails && (
                <Box sx={{ mb: 3, textAlign: 'center' }}>
                    <Typography variant="h4" gutterBottom>
                        Complete Your Purchase
                    </Typography>
                    <Typography variant="h5" color="primary">
                        {new Intl.NumberFormat('en-IE', {
                            style: 'currency',
                            currency: (paymentDetails.currency || 'EUR').toUpperCase(),
                        }).format(paymentDetails.amount / 100)}
                    </Typography>
                </Box>
            )}

            <Elements stripe={stripePromise} options={options}>
                <PaymentCard
                    clientSecret={clientSecret}
                    onSuccess={handleSuccess}
                    onCancel={handleCancel}
                />
            </Elements>
        </Container>
    );
}