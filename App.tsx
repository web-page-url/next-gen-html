import React, { useState, useEffect } from 'react';
import { lessons } from './data/lessons';
import { LessonView } from './components/LessonView';
import { UserProgress } from './types';
import { Menu, X, Terminal, CheckCircle2, Lock, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('cyberhtml_progress');
    return saved ? JSON.parse(saved) : { completedLessonIds: [], currentLessonId: 1 };
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cyberhtml_progress', JSON.stringify(progress));
  }, [progress]);

  const currentLesson = lessons.find(l => l.id === progress.currentLessonId) || lessons[0];

  const handleLessonComplete = () => {
    if (!progress.completedLessonIds.includes(currentLesson.id)) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#d946ef', '#22c55e']
      });
      
      const newCompleted = [...progress.completedLessonIds, currentLesson.id];
      setProgress(prev => ({
        ...prev,
        completedLessonIds: newCompleted
      }));
    }
  };

  const handleNextLesson = () => {
    const nextId = currentLesson.id + 1;
    if (lessons.find(l => l.id === nextId)) {
      setProgress(prev => ({ ...prev, currentLessonId: nextId }));
    }
  };

  const isCurrentLessonCompleted = progress.completedLessonIds.includes(currentLesson.id);

  return (
    <div className="flex h-screen bg-[#030712] text-slate-100 overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full z-40 bg-slate-950/90 backdrop-blur border-b border-slate-800 flex items-center justify-between p-4">
        <div className="flex items-center gap-2 font-cyber font-bold text-xl text-cyan-400">
          <Terminal className="w-6 h-6" />
          <span>CYBER<span className="text-white">HTML</span></span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-300">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-72 bg-slate-950 border-r border-slate-800 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 hidden lg:flex items-center gap-2 font-cyber font-bold text-2xl text-cyan-400 border-b border-slate-900 shadow-xl">
            <Terminal className="w-8 h-8" />
            <span>CYBER<span className="text-white">HTML</span></span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2 mt-16 lg:mt-0">
            <div className="px-2 py-2 text-xs font-mono text-slate-500 uppercase tracking-widest">Course Modules</div>
            {lessons.map((lesson) => {
              const isCompleted = progress.completedLessonIds.includes(lesson.id);
              const isActive = lesson.id === progress.currentLessonId;
              const isLocked = !isCompleted && lesson.id !== 1 && !progress.completedLessonIds.includes(lesson.id - 1);

              return (
                <button
                  key={lesson.id}
                  disabled={isLocked}
                  onClick={() => {
                    setProgress(prev => ({ ...prev, currentLessonId: lesson.id }));
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all border text-left group
                    ${isActive 
                      ? 'bg-cyan-950/50 border-cyan-500/50 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.2)]' 
                      : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }
                    ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  <div className={`flex items-center justify-center w-6 h-6 rounded border text-xs font-mono
                    ${isCompleted ? 'bg-green-500/20 border-green-500 text-green-400' : 'border-slate-700 bg-slate-900'}
                  `}>
                    {isCompleted ? <CheckCircle2 size={14} /> : <span>{lesson.id}</span>}
                  </div>
                  <span className="flex-1 truncate font-medium text-sm">{lesson.title}</span>
                  {isLocked && <Lock size={12} className="text-slate-600" />}
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-900 bg-slate-950/50">
            <div className="text-xs text-slate-500 font-mono mb-2">PROGRESS</div>
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-purple-600 h-full transition-all duration-500"
                style={{ width: `${(progress.completedLessonIds.length / lessons.length) * 100}%` }}
              ></div>
            </div>
            <div className="mt-2 text-xs text-slate-400 text-right">
              {progress.completedLessonIds.length} / {lessons.length} Modules Online
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative w-full pt-16 lg:pt-0">
        <LessonView 
          lesson={currentLesson} 
          onComplete={handleLessonComplete}
          isCompleted={isCurrentLessonCompleted}
        />

        {/* Floating Navigation Footer for Content Area */}
        {isCurrentLessonCompleted && currentLesson.id < lessons.length && (
          <div className="absolute bottom-6 right-6 z-20 animate-bounce">
            <button 
              onClick={handleNextLesson}
              className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:bg-slate-200 transition-colors"
            >
              Next Lesson <ChevronRight size={20} />
            </button>
          </div>
        )}
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;