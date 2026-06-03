import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Nav } from './components/Nav';
import { SettingsPanel } from './components/Settings';
import { Dashboard } from './pages/Dashboard';
import { Lesson } from './pages/Lesson';
import { Test } from './pages/Test';
import { Achievements } from './pages/Achievements';
import { Leaderboard } from './pages/Leaderboard';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Nav onOpenSettings={() => setSettingsOpen(true)} />

        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lesson/:courseId/:lessonId" element={<Lesson />} />
            <Route path="/test" element={<Test />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </main>

        {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
      </div>
    </BrowserRouter>
  );
}

export default App;
