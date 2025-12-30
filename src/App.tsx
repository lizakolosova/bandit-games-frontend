import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import PaymentPage from "./pages/PaymentPage";
import MainPage from "./pages/MainPage";
import GamePage from "./pages/GamePage";
import GameReadyPage from "./pages/GameReadyPage";
import FriendsPage from "./pages/FriendsPage";
import LibraryPage from "./pages/LibraryPage";
import ProtectedRoute from "./components/shared/ProtectedRoute.tsx";
import InvitationPopup from "./components/shared/InvitationPopup";
import { useInvitationWebSocket } from "./hooks/useInvitationWebSocket";
import CreateGamePage from "./pages/CreateGamePage";
import AdminRoute from "./components/shared/AdminRoute";
import AdminApprovePage from "./pages/admin/AdminApprovePage";

const App: React.FC = () => {
    const navigate = useNavigate();
    const [invitationGameRoomId, setInvitationGameRoomId] = useState<string | null>(null);

    // Listen for invitations globally
    useInvitationWebSocket({
        onInvitationReceived: (inv) => {
            console.log('🎉 Invitation received in App:', inv);
            setInvitationGameRoomId(inv.gameRoomId);
        }
    });

    const handleAcceptInvitation = () => {
        if (invitationGameRoomId) {
            console.log('✅ Accepting invitation, navigating to:', invitationGameRoomId);
            navigate(`/ready/${invitationGameRoomId}`);
            setInvitationGameRoomId(null);
        }
    };

    const handleDeclineInvitation = () => {
        console.log('❌ Declining invitation');
        setInvitationGameRoomId(null);
    };

    return (
        <>
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/payment" element={<PaymentPage />} /> {/* can be moved to protected later */}

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/main" element={<MainPage />} />
                    <Route path="/games/:id" element={<GamePage />} />
                    <Route path="/ready/:id" element={<GameReadyPage />} />
                    <Route path="/friends" element={<FriendsPage />} />
                    <Route path="/library" element={<LibraryPage />} />
                    <Route path="/games/new" element={<CreateGamePage />} />
                </Route>

                {/* Admin-only routes */}
                <Route element={<AdminRoute />}>
                    <Route path="/admin/approve" element={<AdminApprovePage />} />
                    <Route path="/admin" element={<Navigate to="/admin/approve" replace />} />
                </Route>

                {/* Fallback for unknown routes */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {/* Global invitation popup */}
            <InvitationPopup
                open={!!invitationGameRoomId}
                onAccept={handleAcceptInvitation}
                onDecline={handleDeclineInvitation}
            />
        </>
    );
};

export default App;