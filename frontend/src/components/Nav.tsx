import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Keyboard as KeyboardIcon, Settings, Menu, X } from 'lucide-react';

export function Nav({ onOpenSettings }: { onOpenSettings: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: '/', label: 'DASHBOARD' },
    { to: '/test', label: 'TEST' },
    { to: '/achievements', label: 'ACHIEVEMENTS' },
    { to: '/leaderboard', label: 'LEADERBOARD' },
  ];

  return (
    <nav className="border-b border-[var(--color-border)] bg-[var(--color-bg-card)]/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-xl tracking-wider">
          <KeyboardIcon className="w-6 h-6" />
          <span>TMP</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm tracking-widest uppercase transition-colors hover:text-cyan-400 ${isActive ? 'text-cyan-400 border-b-2 border-cyan-400 py-5' : 'text-gray-400'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-400 tracking-widest">
          <div>CALLSIGN: <span className="text-white">GUEST</span></div>
          <button onClick={onOpenSettings} className="hover:text-cyan-400 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setMobileOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col p-6 animate-[fadeIn_0.2s]">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-xl">
              <KeyboardIcon className="w-6 h-6" /> TMP
            </div>
            <button onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="flex flex-col gap-6 text-xl tracking-widest">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => isActive ? 'text-cyan-400' : 'text-gray-400'}
              >
                {link.label}
              </NavLink>
            ))}
            <button onClick={() => { setMobileOpen(false); onOpenSettings(); }} className="text-left text-gray-400 mt-8 flex items-center gap-2">
              <Settings className="w-6 h-6" /> SETTINGS
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
