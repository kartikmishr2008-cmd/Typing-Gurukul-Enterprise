import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTyping } from '../hooks/useTyping';
import { TypingBox } from '../components/TypingBox';
import { Keyboard } from '../components/Keyboard';
import { COURSES } from '../lib/courses';
import { api } from '../lib/api';
import { useAchievements } from '../hooks/useAchievements';
import { AchievementToast } from '../components/AchievementToast';
import { ChevronRight, Target } from 'lucide-react';

export function Lesson() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [results, setResults] = useState<any>(null);

  const { toastAchievement, setToastAchievement, checkAchievements } = useAchievements();

  const course = COURSES.find(c => c.id === courseId);
  const lesson = course?.lessons.find(l => l.id === lessonId);

  const {
    typed, charStates, wpm, accuracy, errors, combo, isCompleted, reset, currentIndex
  } = useTyping({
    text: lesson?.text || '',
    onComplete: (stats) => handleComplete(stats)
  });

  if (!course || !lesson) return <div className="p-8 text-red-500">Lesson not found</div>;

  const handleComplete = async (stats: any) => {
    const passed = stats.wpm >= lesson.targetWpm && stats.accuracy >= 80;
    setResults({ ...stats, passed });

    try {
      await api.post('/progress', {
        courseId: course.id,
        lessonId: lesson.id,
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        completed: passed
      });
      await api.post('/heatmap', { errors: stats.errorMap });
      await checkAchievements(stats, lesson.id);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-6 animate-[fadeIn_0.3s] h-[calc(100vh-4rem)]">
      <AchievementToast achievement={toastAchievement} onDismiss={() => setToastAchievement(null)} />
      {/* Top Bar */}
      <div className="flex justify-between items-center cyber-card p-4">
        <div className="flex items-center gap-2 text-gray-400 text-sm tracking-widest">
          <span>{course.title}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">{lesson.title}</span>
        </div>

        <div className="flex gap-6 font-mono font-bold text-lg">
          <div className="text-gray-500 text-sm flex items-center gap-2">
            <Target className="w-4 h-4 text-purple-400"/> TARGET: {lesson.targetWpm} WPM
          </div>
          <div className="text-cyan-400">WPM {wpm}</div>
          <div className="text-green-400">ACC {accuracy}%</div>
        </div>
      </div>

      {results ? (
        <div className="flex-1 flex items-center justify-center animate-[slideIn_0.3s]">
          <div className={`cyber-card p-8 md:p-12 text-center max-w-2xl w-full ${results.passed ? 'border-green-500/50 shadow-[0_0_30px_rgba(0,255,136,0.1)]' : 'border-red-500/50 shadow-[0_0_30px_rgba(255,45,85,0.1)]'}`}>
            <h2 className={`text-3xl tracking-widest mb-2 ${results.passed ? 'text-green-400' : 'text-red-500'}`}>
              {results.passed ? 'LESSON PASSED' : 'LESSON FAILED'}
            </h2>
            <p className="text-gray-400 mb-8">
              {results.passed
                ? "Excellent typing! You've met the requirements."
                : `You need at least ${lesson.targetWpm} WPM and 80% accuracy.`}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8 bg-black/50 p-6 rounded">
              <div>
                <div className="text-gray-400 text-sm mb-1">WPM</div>
                <div className={`text-4xl ${results.wpm >= lesson.targetWpm ? 'text-white' : 'text-red-500'}`}>{results.wpm}</div>
                <div className="text-xs text-gray-500 mt-1">Target: {lesson.targetWpm}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm mb-1">ACCURACY</div>
                <div className={`text-4xl ${results.accuracy >= 80 ? 'text-green-400' : 'text-red-500'}`}>{results.accuracy}%</div>
                <div className="text-xs text-gray-500 mt-1">Target: 80%</div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button onClick={() => { setResults(null); reset(); }} className="cyber-button px-6 py-2 text-sm border-gray-500 text-gray-300">TRY AGAIN</button>
              {results.passed && (
                <button onClick={() => navigate('/')} className="cyber-button px-8 py-2 font-bold">NEXT LESSON</button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col md:flex-row gap-6">
          <div className="flex-[2] flex flex-col gap-6">
            <TypingBox text={lesson.text} charStates={charStates} currentIndex={currentIndex} />
          </div>
          <div className="flex-[1] flex items-center justify-center">
            <div className="w-full transform scale-75 md:scale-100 origin-center">
              <Keyboard nextKey={lesson.text[currentIndex] || null} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
