
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

interface InvitationPopupProps {
    open: boolean;
    onAccept: () => void;
    onDecline: () => void;
}

export default function InvitationPopup({ open, onAccept, onDecline }: InvitationPopupProps) {
    return (
        <Dialog open={open} onClose={onDecline}>
            <DialogTitle>Game Invitation</DialogTitle>
            <DialogContent>
                <Typography>You've been invited to join a game!</Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onDecline}>Decline</Button>
                <Button onClick={onAccept} variant="contained" color="primary">
                    Join Game
                </Button>
            </DialogActions>
        </Dialog>
    );
}
