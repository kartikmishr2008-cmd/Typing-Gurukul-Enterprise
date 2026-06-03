import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { COURSES } from '../lib/courses';
import { Zap, Trophy, Target, Flame, CheckCircle, Clock, ChevronRight, ChevronDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [expandedCourse, setExpandedCourse] = useState<string | null>(COURSES[0].id);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/stats').then(setStats).catch(console.error);
    api.get('/sessions').then(data => setSessions(data.reverse())).catch(console.error); // ascending for chart
  }, []);

  const getHoursMins = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    return `${h}h ${m}m`;
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-[fadeIn_0.3s]">
      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div className="cyber-card p-4 flex flex-col items-center justify-center gap-2">
          <div className="text-cyan-400 text-xs tracking-widest flex items-center gap-1"><Zap className="w-4 h-4"/> AVG WPM</div>
          <div className="text-3xl font-bold text-white">{stats?.avgWpm || 0}</div>
        </div>
        <div className="cyber-card p-4 flex flex-col items-center justify-center gap-2">
          <div className="text-purple-400 text-xs tracking-widest flex items-center gap-1"><Trophy className="w-4 h-4"/> BEST WPM</div>
          <div className="text-3xl font-bold text-white">{stats?.bestWpm || 0}</div>
        </div>
        <div className="cyber-card p-4 flex flex-col items-center justify-center gap-2">
          <div className="text-green-400 text-xs tracking-widest flex items-center gap-1"><Target className="w-4 h-4"/> ACCURACY</div>
          <div className="text-3xl font-bold text-white">{stats?.accuracy || 0}%</div>
        </div>
        <div className="cyber-card p-4 flex flex-col items-center justify-center gap-2">
          <div className="text-orange-400 text-xs tracking-widest flex items-center gap-1"><Flame className="w-4 h-4"/> STREAK</div>
          <div className="text-3xl font-bold text-white">{stats?.streak || 0}</div>
        </div>
        <div className="cyber-card p-4 flex flex-col items-center justify-center gap-2">
          <div className="text-green-400 text-xs tracking-widest flex items-center gap-1"><CheckCircle className="w-4 h-4"/> PASSED</div>
          <div className="text-3xl font-bold text-white"><span className="text-green-400">{stats?.totalPassed || 0}</span><span className="text-gray-500 text-lg">/{stats?.totalLessons || 0}</span></div>
        </div>
        <div className="cyber-card p-4 flex flex-col items-center justify-center gap-2">
          <div className="text-gray-400 text-xs tracking-widest flex items-center gap-1"><Clock className="w-4 h-4"/> TIME</div>
          <div className="text-xl font-bold text-white">{getHoursMins(stats?.totalTimeSeconds || 0)}</div>
        </div>
      </div>

      {/* Challenge & Charts */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_38.2%] gap-8">
        <div className="space-y-8">
          <div className="cyber-card p-6 border-cyan-500/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="text-cyan-400 text-sm tracking-widest mb-2 flex items-center gap-2"><Target className="w-4 h-4"/> DAILY CHALLENGE</div>
            <h2 className="text-2xl mb-2 text-white">Speed Challenge 50 WPM</h2>
            <p className="text-gray-400 mb-6">Complete the Speed Building lesson #4 today to earn a special badge.</p>
            <button onClick={() => navigate('/lesson/speed/s4')} className="cyber-button px-8 py-3 w-full md:w-auto font-bold bg-cyan-900/30">START CHALLENGE</button>
          </div>

          <div className="cyber-card p-6 h-64 flex flex-col">
            <div className="text-gray-400 tracking-widest text-sm mb-4">WPM OVER TIME</div>
            <div className="flex-1">
              {sessions.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sessions}>
                    <Line type="monotone" dataKey="wpm" stroke="#00d4ff" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500">No session data yet</div>
              )}
            </div>
          </div>
        </div>

        <div className="cyber-card p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="text-gray-400 tracking-widest text-sm">RECENT ACHIEVEMENTS</div>
            <button onClick={() => navigate('/achievements')} className="text-cyan-400 text-xs hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            <div className="text-gray-500 text-center py-8 border border-dashed border-gray-700 rounded">
              Complete lessons or tests to unlock achievements!
            </div>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <div>
        <h2 className="text-cyan-400 tracking-widest text-lg mb-6 border-b border-cyan-900/50 pb-2">TRAINING MODULES</h2>
        <div className="space-y-4">
          {COURSES.map(course => (
            <div key={course.id} className="cyber-card overflow-hidden">
              <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => setExpandedCourse(expandedCourse === course.id ? null : course.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{course.icon}</div>
                  <div>
                    <h3 className="text-white text-lg">{course.title}</h3>
                    <div className="text-gray-500 text-sm">{course.lessons.length} lessons</div>
                  </div>
                </div>
                {expandedCourse === course.id ? <ChevronDown className="text-cyan-400" /> : <ChevronRight className="text-gray-500" />}
              </div>

              {expandedCourse === course.id && (
                <div className="bg-black/50 p-4 border-t border-[var(--color-border)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {course.lessons.map((lesson, idx) => (
                    <div key={lesson.id} className="bg-[var(--color-bg-card)] border border-[var(--color-border)] p-4 rounded flex flex-col justify-between hover:border-cyan-500/50 transition-colors">
                      <div className="text-gray-400 text-xs mb-2">#{idx + 1}</div>
                      <div className="text-white mb-4">{lesson.title}</div>
                      <button
                        onClick={() => navigate(`/lesson/${course.id}/${lesson.id}`)}
                        className="cyber-button px-4 py-2 text-xs self-start"
                      >
                        START
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
