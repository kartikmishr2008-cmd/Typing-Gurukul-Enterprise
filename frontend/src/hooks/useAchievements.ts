import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export function useAchievements() {
  const [toastAchievement, setToastAchievement] = useState<{ id: string; title: string; icon: string } | null>(null);

  const checkAchievements = async (stats: any, currentLessonId?: string) => {
    try {
      const dbStats = await api.get('/stats');
      const unlockedIds: string[] = await api.get('/achievements');

      const toUnlock = [];

      // Check conditions
      if (!unlockedIds.includes('first_step') && dbStats.totalPassed >= 1) {
        toUnlock.push({ id: 'first_step', title: 'First Step', icon: '🎯' });
      }
      if (!unlockedIds.includes('speed_typist') && stats.wpm >= 40) {
        toUnlock.push({ id: 'speed_typist', title: 'Speed Typist', icon: '⚡' });
      }
      if (!unlockedIds.includes('fast_fingers') && stats.wpm >= 60) {
        toUnlock.push({ id: 'fast_fingers', title: 'Fast Fingers', icon: '🚀' });
      }
      if (!unlockedIds.includes('speed_demon') && stats.wpm >= 80) {
        toUnlock.push({ id: 'speed_demon', title: 'Speed Demon', icon: '🔥' });
      }
      if (!unlockedIds.includes('century_typist') && stats.wpm >= 100) {
        toUnlock.push({ id: 'century_typist', title: 'Century Typist', icon: '💯' });
      }
      if (!unlockedIds.includes('perfectionist') && stats.accuracy === 100) {
        toUnlock.push({ id: 'perfectionist', title: 'Perfectionist', icon: '✨' });
      }
      // Simplifications for other achievements due to logic complexity constraints for this demo
      if (!unlockedIds.includes('getting_warmed_up') && dbStats.totalPassed >= 3) {
        toUnlock.push({ id: 'getting_warmed_up', title: 'Getting Warmed Up', icon: '🥉' });
      }
      if (!unlockedIds.includes('dedicated') && dbStats.totalPassed >= 10) {
        toUnlock.push({ id: 'dedicated', title: 'Dedicated', icon: '🥈' });
      }
      if (!unlockedIds.includes('master_student') && dbStats.totalPassed >= 25) {
        toUnlock.push({ id: 'master_student', title: 'Master Student', icon: '🥇' });
      }
      if (!unlockedIds.includes('speed_run') && currentLessonId && stats.duration < 60 && stats.accuracy >= 80) {
        toUnlock.push({ id: 'speed_run', title: 'Speed Run', icon: '🎮' });
      }

      for (const ach of toUnlock) {
        await api.post('/achievements', { achievementId: ach.id });
        setToastAchievement(ach);
      }
    } catch (e) { console.error(e); }
  };

  return { toastAchievement, setToastAchievement, checkAchievements };
}
