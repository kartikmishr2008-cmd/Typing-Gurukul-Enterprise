import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';

const ALL_ACHIEVEMENTS = [
  { id: 'first_step', title: 'First Step', desc: 'Complete any lesson', icon: '🎯' },
  { id: 'speed_typist', title: 'Speed Typist', desc: 'Reach 40 WPM', icon: '⚡' },
  { id: 'fast_fingers', title: 'Fast Fingers', desc: 'Reach 60 WPM', icon: '🚀' },
  { id: 'speed_demon', title: 'Speed Demon', desc: 'Reach 80 WPM', icon: '🔥' },
  { id: 'century_typist', title: 'Century Typist', desc: 'Reach 100 WPM', icon: '💯' },
  { id: 'perfectionist', title: 'Perfectionist', desc: '100% accuracy on any test', icon: '✨' },
  { id: 'sharpshooter', title: 'Sharpshooter', desc: '5 tests with ≥95% accuracy', icon: '🏅' },
  { id: 'getting_warmed_up', title: 'Getting Warmed Up', desc: 'Complete 3 lessons', icon: '🥉' },
  { id: 'dedicated', title: 'Dedicated', desc: 'Complete 10 lessons', icon: '🥈' },
  { id: 'master_student', title: 'Master Student', desc: 'Complete 25 lessons', icon: '🥇' },
  { id: 'on_a_roll', title: 'On A Roll', desc: '3-day streak', icon: '⚔️' },
  { id: 'unstoppable', title: 'Unstoppable', desc: '7-day streak', icon: '⭐' },
  { id: 'marathon', title: 'Marathon', desc: 'Type for 30 minutes total', icon: '⏱️' },
  { id: 'speed_run', title: 'Speed Run', desc: 'Complete a lesson in under 60 seconds', icon: '🎮' },
  { id: 'comeback_kid', title: 'Comeback Kid', desc: 'Pass a lesson on 3rd attempt', icon: '💪' },
  { id: 'night_owl', title: 'Night Owl', desc: 'Complete a session after midnight', icon: '🦉' }
];

export function Achievements() {
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);

  useEffect(() => {
    api.get('/achievements').then(setUnlockedIds).catch(console.error);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 animate-[fadeIn_0.3s]">
      <div className="mb-8 border-b border-[var(--color-border)] pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400 tracking-widest">ACHIEVEMENTS</h1>
          <p className="text-gray-400 mt-2">Unlock these by completing lessons and tests.</p>
        </div>
        <div className="text-xl font-mono">
          <span className="text-purple-400">{unlockedIds.length}</span>
          <span className="text-gray-600"> / {ALL_ACHIEVEMENTS.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ALL_ACHIEVEMENTS.map(ach => {
          const isUnlocked = unlockedIds.includes(ach.id);

          return (
            <div
              key={ach.id}
              className={`cyber-card p-6 flex flex-col items-center text-center gap-4 transition-all ${
                isUnlocked
                  ? 'border-cyan-500/50 bg-[var(--color-bg-card)]'
                  : 'border-gray-800 bg-black opacity-50 grayscale'
              }`}
            >
              <div className={`text-5xl ${isUnlocked ? 'drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]' : ''}`}>
                {ach.icon}
              </div>
              <div>
                <h3 className={`font-bold uppercase tracking-wider mb-1 ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>
                  {isUnlocked ? ach.title : '???'}
                </h3>
                <p className="text-sm text-gray-500">
                  {isUnlocked ? ach.desc : 'Locked'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
