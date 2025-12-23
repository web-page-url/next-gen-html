import React, { useEffect, useRef } from 'react';
import { Lesson } from '../types';
import { BookOpen, Cpu, Lightbulb, Zap, ArrowDown, Check, Star } from 'lucide-react';
import { CodePlayground } from './CodePlayground';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: () => void;
  isCompleted: boolean;
}

export const LessonView: React.FC<LessonViewProps> = ({ lesson, onComplete, isCompleted }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to top when lesson changes
    if (containerRef.current) {
      containerRef.current.scrollTo(0, 0);
    }
  }, [lesson.id]);

  return (
    <div ref={containerRef} className="h-full overflow-y-auto pb-24 md:pb-8 relative scroll-smooth">
       {/* Background Glow */}
       <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-cyan-900/30 to-transparent pointer-events-none" />

      {/* Hero Image Section */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden group">
        <img 
          src={lesson.heroImage} 
          alt={lesson.title} 
          className="w-full h-full object-cover opacity-60 mix-blend-overlay transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full z-10">
            <div className="max-w-5xl mx-auto space-y-3 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 text-xs font-mono backdrop-blur-md font-bold shadow-lg shadow-cyan-500/20">
                    <Cpu size={14} />
                    <span>LEVEL 0{lesson.id}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-cyber font-bold text-white drop-shadow-[0_0_25px_rgba(6,182,212,0.6)] tracking-tight">
                    {lesson.title}
                </h1>
            </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 space-y-12 -mt-6 relative z-10">
        
        {/* Intro */}
        <div className="bg-slate-900/80 backdrop-blur-xl border-l-8 border-cyan-500 p-6 rounded-r-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
           {lesson.intro.split('\n').map((line, index) => (
             <p key={index} className="text-xl md:text-2xl text-slate-100 leading-snug font-medium mb-3 last:mb-0">
               {line}
             </p>
           ))}
        </div>

        {/* Dynamic Concept Cards */}
        <div className="space-y-4">
             <div className="flex items-center gap-3 text-pink-400 mb-2">
                <BookOpen className="w-6 h-6" />
                <h2 className="text-2xl font-cyber font-bold text-white">The Basics</h2>
             </div>
             
             <div className="grid md:grid-cols-3 gap-4">
                {lesson.conceptCards.map((card, idx) => (
                    <div key={idx} className="bg-slate-900/50 backdrop-blur-md rounded-xl p-5 border border-slate-700 hover:border-pink-500 hover:bg-slate-900/70 transition-all duration-300 shadow-lg group hover:-translate-y-1">
                        <div className="text-pink-400 font-bold font-cyber text-lg mb-2 group-hover:text-pink-300">{card.title}</div>
                        <div className="text-slate-300 text-base leading-relaxed">{card.text}</div>
                    </div>
                ))}
             </div>
        </div>

        {/* Analogy Section */}
        <div className="bg-indigo-950/40 backdrop-blur-md rounded-2xl p-6 border border-indigo-500/30 hover:border-indigo-400 hover:bg-indigo-900/40 transition-all duration-300 shadow-xl group">
            <div className="flex items-center gap-4 text-indigo-300 mb-4">
                <div className="p-2 bg-indigo-500/20 rounded-lg group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-cyber font-bold text-white">In Real Life...</h2>
            </div>
            {lesson.analogy.split('\n').map((line, index) => (
                 <p key={index} className="text-indigo-100 text-lg font-medium italic leading-relaxed mb-2 last:mb-0">
                    "{line}"
                </p>
            ))}
        </div>

        {/* Code Example Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-cyan-400 mb-2">
            <span className="font-cyber font-bold text-3xl">Code Time!</span> 
            <span className="text-3xl animate-bounce">🚀</span>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-6 items-start">
              {/* Code Block */}
              <div className="mockup-code bg-[#0B1120] border-2 border-slate-700 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] relative group">
                <div className="flex px-6 py-3 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
                  <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="ml-4 text-xs text-slate-400 font-mono">example.html</span>
                </div>
                <pre className="p-6 overflow-x-auto text-base md:text-lg font-code text-pink-300 leading-loose">
                  <code>{lesson.codeExample}</code>
                </pre>
              </div>

              {/* Code Explanation Points */}
              <div className="flex flex-col gap-3 justify-center h-full pt-2">
                  <h3 className="text-slate-400 font-cyber text-sm uppercase tracking-wider mb-2">How it works:</h3>
                  {lesson.codeExplanationPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-slate-800/40 p-3 rounded-lg border-l-2 border-yellow-500/50">
                         <div className="mt-1 text-yellow-500 shrink-0"><Check size={16} /></div>
                         <p className="text-slate-300 text-base font-medium">
                            {point}
                         </p>
                      </div>
                  ))}
              </div>
          </div>
        </div>

        {/* Challenge Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-cyan-500/50 rounded-2xl p-1 shadow-[0_0_60px_rgba(8,145,178,0.2)] relative overflow-hidden my-12 group">
          <div className="bg-slate-950/90 backdrop-blur-xl rounded-[12px] p-6 md:p-8 relative z-10 h-full">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl text-white shadow-lg shadow-cyan-500/30 animate-pulse">
                <Zap className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-cyber font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">
                  Your Turn!
                </h2>
              </div>
            </div>
            
            <div className="mb-8 border-b border-slate-800 pb-6 space-y-2">
                 {lesson.challengeInstructions.split('\n').map((line, index) => (
                     <div key={index} className="flex items-start gap-3">
                        <Star className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                        <p className="text-slate-200 text-lg font-light">
                          {line}
                        </p>
                     </div>
                 ))}
            </div>

            <CodePlayground 
              placeholder={lesson.placeholderCode}
              validationKeywords={lesson.validationKeywords}
              onSuccess={onComplete}
              isLessonCompleted={isCompleted}
            />
          </div>
          
           {/* Decorative elements */}
           <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-cyan-500/30 transition-colors duration-500"></div>
           <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        </div>

      </div>
    </div>
  );
};