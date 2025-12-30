import { useState, useEffect, useCallback } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import PaymentPage from "./pages/PaymentPage";
import MainPage from "./pages/MainPage";
import FriendsPage from "./pages/FriendsPage";
import LibraryPage from "./pages/LibraryPage";
import Chatbot from "./components/shared/chatbot/Chatbot";

import ProtectedRoute from "./components/shared/ProtectedRoute.tsx";
import InvitationPopup from "./components/shared/InvitationPopup";
import { useInvitationWebSocket } from "./hooks/useInvitationWebSocket";
import CreateGamePage from "./pages/CreateGamePage";
import AdminRoute from "./components/shared/AdminRoute";
import AdminApprovePage from "./pages/admin/AdminApprovePage";
import { useAuth } from "./auth/AuthContext.tsx";
import { GamePageWrapper } from "./components/game/GamePageWrappers.tsx";
import { GameReadyPageWrapper } from "./components/gameReady/GameReadyPageWrappers.tsx";

const App: React.FC = () => {
    const navigate = useNavigate();
    const { keycloak, isAuthenticated, isInitialized } = useAuth();
    const [invitationGameRoomId, setInvitationGameRoomId] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        if (isInitialized && isAuthenticated) {
            setUserId(keycloak.tokenParsed?.sub ?? null);
        }
    }, [isInitialized, isAuthenticated, keycloak]);

    //  Memoize callback to prevent hook re-initialization
    const handleInvitationReceived = useCallback((inv: any) => {
        console.log('Invitation received in App:', inv);
        setInvitationGameRoomId(inv.gameRoomId);
    }, []);

    //  Hook called BEFORE early return
    useInvitationWebSocket({
        userId,
        onInvitationReceived: handleInvitationReceived
    });

    // Early return AFTER all hooks
    if (!isInitialized) {
        return <div>Loading Auth...</div>;
    }

    const handleAcceptInvitation = () => {
        if (invitationGameRoomId) {
            console.log(' Accepting invitation, navigating to:', invitationGameRoomId);
            navigate(`/ready/${invitationGameRoomId}`);
            setInvitationGameRoomId(null);
        }
    };

    const handleDeclineInvitation = () => {
        console.log(' Declining invitation');
        setInvitationGameRoomId(null);
    };

    return (
        <>
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/chatbot" element={<Chatbot />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/main" element={<MainPage />} />
                    <Route path="/games/:id" element={<GamePageWrapper />} />
                    <Route path="/ready/:id" element={<GameReadyPageWrapper />} />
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
            <Chatbot />
        </>
    );
};

export default App;