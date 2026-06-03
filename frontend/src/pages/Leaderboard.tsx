import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Trophy } from 'lucide-react';

export function Leaderboard() {
  const [sessions, setSessions] = useState<any[]>([]);

  useEffect(() => {
    api.get('/sessions').then(data => {
      // Sort by WPM descending for leaderboard
      const sorted = [...data].sort((a, b) => b.wpm - a.wpm).slice(0, 20);
      setSessions(sorted);
    }).catch(console.error);
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 animate-[fadeIn_0.3s]">
      <div className="mb-8 text-center">
        <Trophy className="w-16 h-16 text-cyan-400 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]" />
        <h1 className="text-3xl font-bold text-white tracking-widest">GLOBAL LEADERBOARD</h1>
        <p className="text-gray-400 mt-2">Top 20 Typists</p>
      </div>

      <div className="cyber-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/50 border-b border-[var(--color-border)] text-gray-500 text-sm tracking-widest">
              <th className="p-4 w-20 text-center">RANK</th>
              <th className="p-4">PLAYER</th>
              <th className="p-4 text-right">WPM</th>
              <th className="p-4 text-right">ACCURACY</th>
              <th className="p-4 text-right hidden md:table-cell">TIME</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session, i) => {
              const rank = i + 1;
              let rankColor = 'text-gray-500';
              let rowBg = '';

              if (rank === 1) { rankColor = 'text-yellow-400 font-bold'; rowBg = 'bg-yellow-500/5'; }
              else if (rank === 2) { rankColor = 'text-gray-300 font-bold'; rowBg = 'bg-gray-300/5'; }
              else if (rank === 3) { rankColor = 'text-orange-400 font-bold'; rowBg = 'bg-orange-400/5'; }

              return (
                <tr key={session.id} className={`border-b border-[var(--color-border)] hover:bg-white/5 transition-colors ${rowBg}`}>
                  <td className={`p-4 text-center font-mono ${rankColor}`}>#{rank}</td>
                  <td className="p-4 text-white uppercase tracking-wider">{session.playerId}</td>
                  <td className="p-4 text-right text-cyan-400 font-bold text-xl">{session.wpm}</td>
                  <td className="p-4 text-right text-green-400">{session.accuracy}%</td>
                  <td className="p-4 text-right text-gray-500 hidden md:table-cell">{session.duration}s</td>
                </tr>
              );
            })}
            {sessions.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">No scores recorded yet. Be the first!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
