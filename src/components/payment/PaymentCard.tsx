// components/payment/PaymentCard.tsx

import { useState, type FormEvent } from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    Button,
    Box,
    Alert,
    CircularProgress,
    Typography,
    Divider,
} from '@mui/material';
import { CreditCard, Lock } from '@mui/icons-material';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

interface PaymentCardProps {
    clientSecret: string;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function PaymentCard({ clientSecret, onSuccess, onCancel }: PaymentCardProps) {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            // Stripe.js hasn't loaded yet
            return;
        }

        setLoading(true);
        setError(null);
        setMessage(null);

        try {
            const { error: submitError } = await elements.submit();
            if (submitError) {
                setError(submitError.message || 'Payment validation failed');
                setLoading(false);
                return;
            }

            // Confirm the payment
            const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
                elements,
                clientSecret,
                confirmParams: {
                    return_url: window.location.origin + '/payment-success',
                },
                redirect: 'if_required', // Don't redirect if not necessary
            });

            if (confirmError) {
                setError(confirmError.message || 'Payment failed');
                setLoading(false);
                return;
            }

            // Payment succeeded
            if (paymentIntent && paymentIntent.status === 'succeeded') {
                setMessage('Payment successful!');
                // Wait a moment to show success message
                setTimeout(() => {
                    onSuccess();
                }, 1000);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Payment failed');
            setLoading(false);
        }
    };

    return (
        <Card elevation={3}>
            <CardHeader
                title={
                    <Box display="flex" alignItems="center" gap={1}>
                        <CreditCard />
                        <Typography variant="h6">Payment Details</Typography>
                    </Box>
                }
                subheader={
                    <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                        <Lock fontSize="small" color="success" />
                        <Typography variant="caption" color="text.secondary">
                            Secure payment powered by Stripe
                        </Typography>
                    </Box>
                }
            />
            <Divider />
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <Box display="flex" flexDirection="column" gap={3}>
                        {error && <Alert severity="error">{error}</Alert>}
                        {message && <Alert severity="success">{message}</Alert>}

                        {/* Stripe Payment Element - handles all payment methods */}
                        <Box sx={{ minHeight: '200px' }}>
                            <PaymentElement
                                options={{
                                    layout: 'tabs',
                                }}
                            />
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        <Box display="flex" gap={2}>
                            <Button
                                variant="outlined"
                                color="secondary"
                                fullWidth
                                onClick={onCancel}
                                disabled={loading || !stripe || !elements}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                fullWidth
                                disabled={loading || !stripe || !elements}
                                startIcon={loading ? <CircularProgress size={20} /> : <Lock />}
                            >
                                {loading ? 'Processing...' : 'Pay Now'}
                            </Button>
                        </Box>

                        <Typography variant="caption" color="text.secondary" textAlign="center">
                            By completing this purchase, you agree to the terms and conditions
                        </Typography>
                    </Box>
                </form>
            </CardContent>
        </Card>
    );
}