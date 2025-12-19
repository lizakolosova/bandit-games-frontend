
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import PaymentPage from "./pages/PaymentPage";
import MainPage from "./pages/MainPage";
import GamePage from "./pages/GamePage";
import GameReadyPage from "./pages/GameReadyPage";
import FriendsPage from "./pages/FriendsPage";
import LibraryPage from "./pages/LibraryPage";
import ProtectedRoute from "./components/shared/ProtectedRoute.tsx";
import RegisterPage from "./pages/RegisterPage";

const App: React.FC = () => {
    return (
        <Routes>
            {/* Public landing page */}
            <Route path="/payment" element={<PaymentPage />} />    {/* move to protected routes later */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<RegisterPage />} />


            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/main" element={<MainPage />} />
                <Route path="/games/:id" element={<GamePage />} />
                <Route path="/ready/:id" element={<GameReadyPage />} />
                <Route path="/friends" element={<FriendsPage />} />
                <Route path="/library" element={<LibraryPage />} />
            </Route>

            {/* Fallback for unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default App;
