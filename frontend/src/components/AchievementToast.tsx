import React, { useEffect } from 'react';

interface AchievementToastProps {
  achievement: { id: string; title: string; icon: string } | null;
  onDismiss: () => void;
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  useEffect(() => {
    if (achievement) {
      const timer = setTimeout(onDismiss, 3000);
      return () => clearTimeout(timer);
    }
  }, [achievement, onDismiss]);

  if (!achievement) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-[slideIn_0.3s_ease-out]">
      <div className="cyber-card flex items-center gap-4 p-4 rounded border-purple-500 bg-purple-900/20 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
        <div className="text-4xl">{achievement.icon}</div>
        <div>
          <div className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-1">Achievement Unlocked!</div>
          <div className="text-white text-lg">{achievement.title}</div>
        </div>
      </div>
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
