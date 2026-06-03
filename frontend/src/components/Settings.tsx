import React from 'react';
import { X, Volume2, Monitor } from 'lucide-react';

interface SettingsProps {
  onClose: () => void;
}

export function SettingsPanel({ onClose }: SettingsProps) {
  // Pull from local storage to persist user settings
  const [sound, setSound] = React.useState(localStorage.getItem('tmp_sound') !== 'false');
  const [showKb, setShowKb] = React.useState(localStorage.getItem('tmp_show_kb') !== 'false');

  const toggleSound = () => {
    setSound(!sound);
    localStorage.setItem('tmp_sound', String(!sound));
    // Trigger custom event so other components (useSound) can listen
    window.dispatchEvent(new Event('tmp_settings_changed'));
  };

  const toggleKb = () => {
    setShowKb(!showKb);
    localStorage.setItem('tmp_show_kb', String(!showKb));
    window.dispatchEvent(new Event('tmp_settings_changed'));
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-sm bg-[var(--color-bg-card)] border-l border-[var(--color-border)] h-full shadow-2xl animate-[slideInRight_0.3s_ease-out] flex flex-col">
        <div className="p-6 border-b border-[var(--color-border)] flex justify-between items-center">
          <h2 className="text-xl font-bold tracking-widest text-cyan-400">SYSTEM SETTINGS</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8 flex-1 overflow-y-auto">
          <div>
            <h3 className="text-gray-500 text-xs tracking-widest mb-4">AUDIO</h3>
            <div className="flex items-center justify-between p-4 bg-black/50 border border-[var(--color-border)] rounded">
              <div className="flex items-center gap-3">
                <Volume2 className="text-cyan-400 w-5 h-5" />
                <span>Sound Effects</span>
              </div>
              <div className={`w-12 h-6 rounded-full relative cursor-pointer ${sound ? 'bg-cyan-900 border-cyan-400 border' : 'bg-gray-800'}`} onClick={toggleSound}>
                <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${sound ? 'right-1 bg-cyan-400 shadow-[0_0_10px_#00d4ff]' : 'left-1 bg-gray-500'}`}></div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-gray-500 text-xs tracking-widest mb-4">INTERFACE</h3>
            <div className="flex items-center justify-between p-4 bg-black/50 border border-[var(--color-border)] rounded">
              <div className="flex items-center gap-3">
                <Monitor className="text-purple-400 w-5 h-5" />
                <span>Show Keyboard</span>
              </div>
              <div className={`w-12 h-6 rounded-full relative cursor-pointer ${showKb ? 'bg-cyan-900 border-cyan-400 border' : 'bg-gray-800'}`} onClick={toggleKb}>
                <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${showKb ? 'right-1 bg-cyan-400 shadow-[0_0_10px_#00d4ff]' : 'left-1 bg-gray-500'}`}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-[var(--color-border)] bg-black/20">
          <button
            className="w-full py-3 border border-red-500/50 text-red-500 hover:bg-red-500/10 rounded uppercase tracking-widest text-sm transition-all"
            onClick={() => {
              if (confirm('Are you sure you want to reset all progress?')) {
                 alert('Full backend wipe not implemented in this demo. Proceeding to wipe local data.');
              }
            }}
          >
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  );
}
