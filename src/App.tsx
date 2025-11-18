import React from 'react';
import { Routes, Route } from 'react-router-dom';

import TictocTec from './pages/public/TictoctecPage.tsx'

const App: React.FC  = () => {
    return (
        <Routes>

            <Route path="/" element={<TictocTec />} />
        </Routes>
    )
}

export default App
