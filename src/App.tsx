import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import MainPage from './pages/MainPage';
import GamePage from './pages/GamePage';
import GameReadyPage from './pages/GameReadyPage';
import FriendsPage from './pages/FriendsPage';
import LibraryPage from './pages/LibraryPage';

const App: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/games/:id" element={<GamePage />} />
            <Route path="/ready/:id" element={<GameReadyPage />} />
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/library" element={<LibraryPage />} />
        </Routes>
    );
}

export default App;