import React, { useState, useEffect } from 'react';
import { Terminal, CheckCircle, AlertCircle, Sparkles, Eye, Play } from 'lucide-react';
import { CyberButton } from './CyberButton';

interface CodePlaygroundProps {
  placeholder: string;
  validationKeywords: string[];
  onSuccess: () => void;
  isLessonCompleted: boolean;
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({ 
  placeholder, 
  validationKeywords, 
  onSuccess,
  isLessonCompleted
}) => {
  const [code, setCode] = useState(placeholder);
  const [feedback, setFeedback] = useState<{type: 'success' | 'error' | 'idle', msg: string}>({ type: 'idle', msg: '' });
  const [isShake, setIsShake] = useState(false);

  // Reset local state when props change (new lesson)
  useEffect(() => {
    setCode(placeholder);
    setFeedback({ type: 'idle', msg: '' });
  }, [placeholder]);

  const handleCheck = () => {
    const normalize = (str: string) => str.toLowerCase().replace(/\s+/g, '');
    const codeNormalized = normalize(code);
    
    // Check if all keywords exist
    const missing = validationKeywords.find(keyword => !codeNormalized.includes(normalize(keyword)));

    if (!missing) {
      setFeedback({ type: 'success', msg: 'System Validated! Code compiled successfully.' });
      onSuccess();
    } else {
      setFeedback({ type: 'error', msg: `Error: Missing required element related to '${missing.replace(/[<>]/g, '')}'. Try again!` });
      setIsShake(true);
      setTimeout(() => setIsShake(false), 500);
    }
  };

  return (
    <div className="flex flex-col gap-6 mt-6">
      
      {/* Split View Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px] lg:h-[400px]">
        
        {/* Editor Pane */}
        <div className="relative group flex flex-col h-full">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col h-full shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
                <div className="flex items-center gap-2 text-slate-400">
                  <Terminal size={16} />
                  <span className="text-xs font-mono font-bold tracking-wider">INPUT_CODE</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                </div>
              </div>

              {/* Textarea */}
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={`flex-1 w-full bg-[#0B1120] text-green-400 font-code p-5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none text-sm md:text-base leading-relaxed ${isShake ? 'animate-pulse' : ''}`}
                spellCheck={false}
                placeholder="// Type your HTML here..."
              />
            </div>
        </div>

        {/* Live Preview Pane */}
        <div className="relative group flex flex-col h-full">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-yellow-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
             <div className="relative bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col h-full shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Eye size={16} />
                      <span className="text-xs font-mono font-bold tracking-wider">LIVE_RESULT</span>
                    </div>
                    <div className="px-2 py-0.5 bg-green-500/10 border border-green-500/30 rounded text-[10px] text-green-400 font-mono animate-pulse">
                      ONLINE
                    </div>
                </div>
                
                {/* Iframe Preview */}
                <div className="flex-1 bg-white/5 relative">
                   {/* We wrap the user content in a clean styling context */}
                   <iframe 
                      srcDoc={`
                        <!DOCTYPE html>
                        <html>
                          <head>
                            <style>
                              body { 
                                margin: 0; 
                                padding: 20px; 
                                font-family: 'Segoe UI', system-ui, sans-serif;
                                color: #f1f5f9; /* Slate-100 */
                                background-color: #1e293b; /* Slate-800 mostly */
                                line-height: 1.6;
                              }
                              h1 { color: #22d3ee; margin-top: 0; font-size: 2em; font-weight: 800; }
                              h2 { color: #818cf8; margin-top: 0.5em; font-size: 1.5em; }
                              p { margin-bottom: 1em; color: #cbd5e1; }
                              a { color: #f472b6; text-decoration: none; border-bottom: 2px solid #f472b6; font-weight: bold; transition: opacity 0.2s; }
                              a:hover { opacity: 0.8; }
                              ul, ol { padding-left: 24px; margin-bottom: 1em; color: #cbd5e1; }
                              li { margin-bottom: 0.5em; }
                              img { max-width: 100%; border-radius: 12px; border: 3px solid #334155; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
                              
                              /* Scrollbar for iframe */
                              ::-webkit-scrollbar { width: 8px; }
                              ::-webkit-scrollbar-track { background: transparent; }
                              ::-webkit-scrollbar-thumb { background: #475569; border-radius: 4px; }
                            </style>
                          </head>
                          <body>
                            ${code}
                          </body>
                        </html>
                      `}
                      title="Live Preview"
                      className="w-full h-full"
                      sandbox="allow-scripts" 
                  />
                  
                  {/* Empty State Overlay if code is mostly empty */}
                  {code.length < 10 && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-slate-500 font-mono text-sm">Waiting for input...</span>
                     </div>
                  )}
                </div>
             </div>
        </div>

      </div>

      {/* Controls & Feedback */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800/50 backdrop-blur-sm">
        <div className="flex-1 w-full sm:w-auto min-h-[40px] flex items-center">
          {feedback.type === 'success' && (
            <div className="flex items-center gap-2 text-green-400 animate-in fade-in slide-in-from-left-2">
              <CheckCircle size={20} className="shrink-0" />
              <span className="font-mono text-sm font-bold">{feedback.msg}</span>
            </div>
          )}
          {feedback.type === 'error' && (
            <div className="flex items-center gap-2 text-red-400 animate-in fade-in slide-in-from-left-2">
              <AlertCircle size={20} className="shrink-0" />
              <span className="font-mono text-sm font-bold">{feedback.msg}</span>
            </div>
          )}
        </div>

        {isLessonCompleted ? (
           <div className="flex items-center gap-3 text-cyan-400 font-cyber font-bold animate-pulse px-6 py-2 bg-cyan-950/30 rounded-full border border-cyan-500/30">
             <Sparkles className="text-yellow-400" size={20} />
             <span>MISSION COMPLETE</span>
           </div>
        ) : (
          <CyberButton onClick={handleCheck} variant="success" glow className="w-full sm:w-auto flex items-center justify-center gap-2 group">
            <Play size={18} className="fill-current group-hover:scale-110 transition-transform" />
            <span>RUN CODE</span>
          </CyberButton>
        )}
      </div>
    </div>
  );
};