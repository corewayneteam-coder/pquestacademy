import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { X, Play, Terminal, CheckCircle, XCircle, Zap, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../services/apiClient';

export default function IdeMission({ gameData, mission, onComplete }) {
  const navigate = useNavigate();
  const [code, setCode] = useState(mission.initialCode);
  const [output, setOutput] = useState('');
  const [isSuccess, setIsSuccess] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('> Transmitting payload to server...\n> Initializing Python 3.10 Environment...\n');
    setIsSuccess(null);
    
    // Simulate network/execution delay
    setTimeout(() => {
      let passed = true;
      let mockOutput = mission.expectedOutput;

      // Simulated Validation
      mission.validationRules.forEach(rule => {
        if (!code.includes(rule)) {
          passed = false;
        }
      });

      if (passed) {
        setOutput(prev => prev + `> [SUCCESS] Program terminated with exit code 0\n\n[STDOUT]:\n${mockOutput}`);
        setIsSuccess(true);
      } else {
        setOutput(prev => prev + `> [ERROR] Mission validation failed. \n\n[STDERR]:\nSyntaxError: Invalid syntax or missing required objective keyword. Ensure you follow the mission briefing.`);
        setIsSuccess(false);
      }
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="h-screen bg-slate-900 flex flex-col font-sans text-slate-300">
      
      {/* Top Header */}
      <div className="h-16 bg-slate-950 border-b border-slate-800 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
            <button onClick={() => navigate('/student/adventure-map')} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
                <X size={20} />
            </button>
            <div className="font-mono text-sm font-bold text-slate-300 flex items-center gap-2">
                <span className="text-academic-teal">SYSTEM_OVERRIDE</span> 
                <span className="text-slate-600">/</span> 
                {gameData.title}
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700">
                <Zap size={14} className="text-academic-orange" />
                <span className="text-xs font-mono font-bold text-white">100 XP REWARD</span>
            </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Mission Briefing */}
        <div className="w-1/3 min-w-[300px] border-r border-slate-800 bg-slate-900/50 p-6 flex flex-col overflow-y-auto">
           <div className="mb-6">
              <div className="text-xs font-bold text-academic-blue uppercase tracking-wider mb-2 font-mono">Mission Briefing</div>
              <h1 className="text-2xl font-black text-white mb-4">{mission.title}</h1>
              <p className="text-slate-400 leading-relaxed text-sm">
                {mission.objective}
              </p>
           </div>

           <div className="mb-8">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 font-mono">Target Output</div>
              <div className="bg-black rounded-lg p-4 font-mono text-sm text-green-400 border border-slate-800 shadow-inner">
                {mission.expectedOutput}
              </div>
           </div>

           <div className="mb-8">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 font-mono">Hints</div>
              <ul className="space-y-2">
                 {mission.hints.map((hint, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="text-academic-teal font-mono">_&gt;</span> {hint}
                    </li>
                 ))}
              </ul>
           </div>

           <div className="mt-auto">
               {isSuccess === true && (
                   <div className="bg-green-900/30 border border-green-500/50 rounded-xl p-6 text-center animate-fade-in shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                      <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(34,197,94,0.5)]">
                          <CheckCircle size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">System Breached!</h3>
                      <p className="text-green-200 text-sm mb-6">Mission accomplished successfully.</p>
                      <button 
                        onClick={onComplete}
                        className="w-full py-3 bg-green-500 hover:bg-green-400 text-slate-900 font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                         Claim Reward <ChevronRight size={18} />
                      </button>
                   </div>
               )}
           </div>
        </div>

        {/* Right Side: Editor & Console */}
        <div className="flex-1 flex flex-col min-w-0">
           
           {/* Editor */}
           <div className="flex-1 relative bg-[#1e1e1e]">
              <Editor
                height="100%"
                defaultLanguage="python"
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val)}
                options={{
                  minimap: { enabled: false },
                  fontSize: 16,
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  padding: { top: 20 },
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  cursorBlinking: "smooth",
                  cursorSmoothCaretAnimation: "on"
                }}
              />
              
              {/* Run Button Overlay */}
              <div className="absolute bottom-6 right-6 z-10">
                 <button 
                    onClick={handleRunCode}
                    disabled={isRunning || isSuccess}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold font-mono text-sm transition-all shadow-lg ${
                      isRunning ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 
                      isSuccess ? 'bg-green-600 text-white shadow-green-500/20' : 
                      'bg-academic-blue text-white hover:bg-blue-500 hover:scale-105 shadow-blue-500/20'
                    }`}
                 >
                    {isRunning ? (
                      <><div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div> EXECUTING...</>
                    ) : isSuccess ? (
                      <><CheckCircle size={18} /> HACK SUCCESSFUL</>
                    ) : (
                      <><Play size={18} fill="currentColor" /> EXECUTE CODE</>
                    )}
                 </button>
              </div>
           </div>

           {/* Terminal Console */}
           <div className="h-64 bg-[#0a0a0a] border-t border-slate-800 flex flex-col shrink-0">
              <div className="h-10 bg-slate-900 flex items-center px-4 border-b border-slate-800 shrink-0 gap-2">
                 <Terminal size={14} className="text-slate-500" />
                 <span className="text-xs font-mono text-slate-400 uppercase">Terminal Output</span>
              </div>
              <div className="p-4 font-mono text-sm overflow-y-auto text-slate-300 whitespace-pre-wrap flex-1">
                 {output || <span className="text-slate-600 italic">No output yet. Click 'Execute Code' to run your program.</span>}
              </div>
           </div>

        </div>

      </div>

      <style>{`
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
