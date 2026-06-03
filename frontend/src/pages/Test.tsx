import React, { useState, useEffect } from 'react';
import { useTyping } from '../hooks/useTyping';
import { TypingBox } from '../components/TypingBox';
import { Keyboard } from '../components/Keyboard';
import { getRandomWords } from '../lib/words';
import { api } from '../lib/api';
import { useAchievements } from '../hooks/useAchievements';
import { AchievementToast } from '../components/AchievementToast';

type Duration = 60 | 120 | 300 | 'custom';

export function Test() {
  const [duration, setDuration] = useState<Duration>(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [text, setText] = useState(getRandomWords(50).join(' '));
  const [customText, setCustomText] = useState('');
  const [isTestActive, setIsTestActive] = useState(false);
  const [results, setResults] = useState<any>(null);

  const { toastAchievement, setToastAchievement, checkAchievements } = useAchievements();

  const {
    typed, charStates, wpm, accuracy, errors, combo, isCompleted, reset, currentIndex, startTime
  } = useTyping({
    text: duration === 'custom' ? customText : text,
    onComplete: (stats) => handleComplete(stats)
  });

  useEffect(() => {
    if (duration !== 'custom') {
      setText(getRandomWords(duration === 60 ? 50 : duration === 120 ? 100 : 250).join(' '));
      setTimeLeft(duration);
    }
  }, [duration]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (startTime && !isCompleted && duration !== 'custom') {
      setIsTestActive(true);
      timer = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const remaining = (duration as number) - elapsed;
        if (remaining <= 0) {
          clearInterval(timer);
          // Simulate complete to trigger stats save
          setIsTestActive(false);
        } else {
          setTimeLeft(remaining);
        }
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [startTime, isCompleted, duration]);

  const handleComplete = async (stats: any) => {
    setIsTestActive(false);
    setResults(stats);
    try {
      await api.post('/sessions', {
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        duration: stats.duration,
        charsTyped: stats.charsTyped,
        errors: stats.errors
      });
      await api.post('/heatmap', { errors: stats.errorMap });
      await checkAchievements(stats);
    } catch (e) { console.error(e); }
  };

  const handleReset = () => {
    reset();
    setResults(null);
    if (duration !== 'custom') {
      setText(getRandomWords(duration === 60 ? 50 : duration === 120 ? 100 : 250).join(' '));
      setTimeLeft(duration);
    }
    setIsTestActive(false);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-6 animate-[fadeIn_0.3s] h-[calc(100vh-4rem)]">
      <AchievementToast achievement={toastAchievement} onDismiss={() => setToastAchievement(null)} />

      {/* Controls & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 cyber-card p-4">
        <div className="flex gap-2 bg-black p-1 rounded-full border border-[var(--color-border)]">
          {([60, 120, 300, 'custom'] as const).map(d => (
            <button
              key={d}
              onClick={() => { setDuration(d); handleReset(); }}
              className={`px-4 py-1 text-sm rounded-full transition-colors ${duration === d ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'text-gray-500 hover:text-white'}`}
            >
              {d === 'custom' ? 'CUSTOM' : `${d} SEC`}
            </button>
          ))}
        </div>

        <div className="flex gap-8 text-xl font-bold">
          <div className="text-gray-400">TIME <span className="text-white font-mono">{duration === 'custom' ? '∞' : timeLeft}s</span></div>
          <div className="text-gray-400">WPM <span className="text-cyan-400 font-mono">{wpm}</span></div>
          <div className="text-gray-400">ACC <span className="text-green-400 font-mono">{accuracy}%</span></div>
          {combo > 0 && <div className="text-purple-400 font-mono animate-bounce">{combo}x COMBO</div>}
        </div>
      </div>

      {duration === 'custom' && !startTime && !results && (
        <textarea
          className="cyber-card p-4 w-full h-32 bg-black/50 text-white font-mono focus:border-cyan-400 outline-none"
          placeholder="Paste custom text here..."
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
        />
      )}

      {/* Main Area */}
      {results ? (
        <div className="flex-1 flex items-center justify-center animate-[slideIn_0.3s]">
          <div className="cyber-card p-8 md:p-12 text-center max-w-2xl w-full border-cyan-500/50 shadow-[0_0_30px_rgba(0,212,255,0.1)]">
            <h2 className="text-3xl text-cyan-400 mb-8 tracking-widest">TEST COMPLETE</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div>
                <div className="text-gray-400 text-sm mb-1">WPM</div>
                <div className="text-4xl text-white">{results.wpm}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-1">ACCURACY</div>
                <div className="text-4xl text-green-400">{results.accuracy}%</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-1">ERRORS</div>
                <div className="text-4xl text-red-500">{results.errors}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-1">TIME</div>
                <div className="text-4xl text-white">{results.duration}s</div>
              </div>
            </div>
            <button onClick={handleReset} className="cyber-button px-8 py-3 text-lg font-bold">TEST AGAIN</button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-6">
          <TypingBox
            text={duration === 'custom' ? customText || ' ' : text}
            charStates={charStates}
            currentIndex={currentIndex}
          />
          <div className="flex-1 min-h-[200px] flex items-end pb-4">
            <Keyboard
              nextKey={duration === 'custom' && !customText ? null : (duration === 'custom' ? customText[currentIndex] : text[currentIndex]) || null}
            />
          </div>
        </div>
      )}
    </div>
  );
}
