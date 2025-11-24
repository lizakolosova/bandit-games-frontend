import { z } from 'zod';


export const playerLoginSchema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type LoginForm = z.infer<typeof playerLoginSchema>;

export const playerRegisterSchema = z.object({
    firstName: z.string().min(2, 'First name required'),
    lastName: z.string().min(2, 'Last name required'),
    address: z.string().min(5, 'Address must be at least 5 characters'),
    phoneNumber: z.string().min(8, 'Phone must be at least 9 digits'),
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be 8+ characters'),
});

export type RegisterForm = z.infer<typeof playerRegisterSchema>;

export interface Player {
    playerId: string;
    playerName: string;
    keycloakSubjectId: string;
}


