import { useState, useEffect, useCallback } from 'react';
import { useSound } from './useSound';

export type CharState = 'pending' | 'correct' | 'incorrect';

interface UseTypingProps {
  text: string;
  onComplete?: (stats: { wpm: number; accuracy: number; charsTyped: number; errors: number; duration: number; errorMap: Record<string, number> }) => void;
}

export function useTyping({ text, onComplete }: UseTypingProps) {
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const [errorMap, setErrorMap] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [combo, setCombo] = useState(0);

  const { playKeySound, playErrorSound, playComboSound } = useSound();

  const calculateStats = useCallback(() => {
    if (!startTime) return { wpm: 0, accuracy: 100, duration: 0 };

    const durationSec = (Date.now() - startTime) / 1000;
    const durationMin = durationSec / 60;

    let correctCount = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === text[i]) correctCount++;
    }

    const wpm = durationMin < 0.05 ? 0 : Math.round((correctCount / 5) / durationMin);
    const accuracy = typed.length === 0 ? 100 : Math.round((correctCount / typed.length) * 100);

    return { wpm, accuracy, duration: Math.round(durationSec) };
  }, [typed, text, startTime]);

  useEffect(() => {
    if (isCompleted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore meta/ctrl/alt keys
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      // Handle completion early return
      if (typed.length >= text.length && e.key !== 'Backspace') return;

      if (e.key === 'Backspace') {
        setTyped(prev => prev.slice(0, -1));
        playKeySound();
        return;
      }

      // Ignore non-character keys (shift, enter, etc) if length > 1
      if (e.key.length > 1) return;

      if (!startTime) setStartTime(Date.now());

      const expectedChar = text[typed.length];

      // Fast forward with errors if user hits spacebar to skip
      let typedChar = e.key;
      if (typedChar === ' ' && expectedChar !== ' ') {
        const nextSpaceIdx = text.indexOf(' ', typed.length);
        if (nextSpaceIdx !== -1) {
            const charsToSkip = nextSpaceIdx - typed.length;
            const errorStr = Array(charsToSkip + 1).fill('_').join(''); // filled with incorrect chars, plus a space
            setTyped(prev => prev + errorStr);
            setCombo(0);
            playErrorSound();
            return;
        }
      }

      if (typedChar === expectedChar) {
        playKeySound();
        const newCombo = combo + 1;
        setCombo(newCombo);
        if (newCombo % 10 === 0 && newCombo > 0) {
          playComboSound();
        }
      } else {
        playErrorSound();
        setCombo(0);
        setErrors(e => e + 1);
        setErrorMap(prev => ({
          ...prev,
          [expectedChar]: (prev[expectedChar] || 0) + 1
        }));
      }

      const newTyped = typed + typedChar;
      setTyped(newTyped);

      if (newTyped.length >= text.length) {
        setIsCompleted(true);
        const stats = calculateStats();
        if (onComplete) {
          onComplete({
            ...stats,
            charsTyped: newTyped.length,
            errors: errors + (typedChar === expectedChar ? 0 : 1),
            errorMap
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [typed, text, startTime, isCompleted, combo, errors, errorMap, onComplete, playKeySound, playErrorSound, playComboSound, calculateStats]);

  const { wpm, accuracy } = calculateStats();

  const charStates: CharState[] = text.split('').map((char, i) => {
    if (i >= typed.length) return 'pending';
    return typed[i] === char ? 'correct' : 'incorrect';
  });

  const reset = () => {
    setTyped('');
    setStartTime(null);
    setErrors(0);
    setErrorMap({});
    setIsCompleted(false);
    setCombo(0);
  };

  return {
    typed,
    charStates,
    wpm,
    accuracy,
    errors,
    combo,
    isCompleted,
    reset,
    currentIndex: typed.length,
    startTime
  };
}
