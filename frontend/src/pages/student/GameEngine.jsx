import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Check, ShieldAlert, Award, Zap, Star } from 'lucide-react';
import apiClient from '../../services/apiClient';
import IdeMission from '../../components/game/IdeMission';

export default function GameEngine() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [gameState, setGameState] = useState('intro'); // intro, playing, feedback, result
  const [gameData, setGameData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [mission, setMission] = useState(null); // For Coding Missions
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null); // { isCorrect: boolean, text: string }
  
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const res = await apiClient.get(`/student/games/${id}`);
        setGameData(res.data.data.game);
        setQuestions(res.data.data.questions || []);
        if (res.data.data.mission) {
            setMission(res.data.data.mission);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchGame();
  }, [id]);

  const handleStart = () => setGameState('playing');

  const handleAnswerClick = (option) => {
    if (gameState === 'feedback') return; // Prevent multiple clicks
    
    setSelectedOption(option);
    const currentQ = questions[currentIndex];
    const isCorrect = option === currentQ.correct;
    
    if (isCorrect) setScore(s => s + 1);
    
    setFeedback({
      isCorrect,
      text: isCorrect ? 'Great job! ' + currentQ.explanation : 'Not quite. ' + currentQ.explanation
    });
    setGameState('feedback');
  };

  const handleNext = async () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(c => c + 1);
      setSelectedOption(null);
      setFeedback(null);
      setGameState('playing');
    } else {
      // Submit result to backend
      try {
        await apiClient.post(`/student/games/${id}/submit`, {
          score,
          total: questions.length
        });
      } catch(e) {
        console.error(e);
      }
      setGameState('result');
    }
  };

  if (loading || !gameData) return <div className="h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin text-academic-blue w-8 h-8 border-4 border-t-transparent rounded-full"></div></div>;

  if (gameData.type === 'Coding Mission' && mission) {
      return <IdeMission gameData={gameData} mission={mission} onComplete={() => navigate('/student/adventure-map')} />;
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="h-screen bg-slate-50 flex flex-col font-sans relative">
      
      {/* Top Navigation */}
      <div className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
              <button onClick={() => navigate('/student/practice-arena')} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors">
                  <X size={20} />
              </button>
              <div className="font-bold text-slate-800">{gameData.title} <span className="text-slate-400 font-normal">| {gameData.type}</span></div>
          </div>
          {gameState === 'playing' || gameState === 'feedback' ? (
              <div className="flex items-center gap-4">
                  <div className="w-48 bg-slate-200 h-3 rounded-full overflow-hidden">
                      <div className="bg-academic-blue h-full transition-all" style={{ width: `${((currentIndex)/questions.length)*100}%` }}></div>
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-500">{currentIndex + 1} / {questions.length}</span>
              </div>
          ) : null}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center relative">
        <div className="w-full max-w-3xl mx-auto">
        
          {/* INTRO SCREEN */}
          {gameState === 'intro' && (
            <div className="academic-card p-12 text-center animate-fade-in shadow-xl">
               <div className="w-24 h-24 bg-academic-blue/10 text-academic-blue rounded-3xl mx-auto flex items-center justify-center mb-6">
                   <Award size={48} />
               </div>
               <h1 className="text-4xl font-heading font-black text-slate-800 mb-4">{gameData.title}</h1>
               <p className="text-lg text-slate-600 mb-8 max-w-lg mx-auto">
                  Get ready to test your skills in this {gameData.type} challenge. Answer correctly to earn XP and coins!
               </p>
               
               <div className="flex justify-center gap-6 mb-10">
                   <div className="bg-slate-50 px-6 py-4 rounded-xl border border-slate-100 flex flex-col items-center">
                       <span className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Questions</span>
                       <span className="text-2xl font-black font-mono text-slate-800">{questions.length}</span>
                   </div>
                   <div className="bg-orange-50 px-6 py-4 rounded-xl border border-orange-100 flex flex-col items-center">
                       <span className="text-sm text-orange-600/80 font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><Zap size={14}/> Max XP</span>
                       <span className="text-2xl font-black font-mono text-academic-orange">+{questions.length * 10}</span>
                   </div>
               </div>

               <button onClick={handleStart} className="academic-btn academic-btn-primary px-12 py-4 text-lg w-full md:w-auto shadow-blue-500/30">
                   Start Challenge
               </button>
            </div>
          )}

          {/* PLAYING & FEEDBACK SCREEN */}
          {(gameState === 'playing' || gameState === 'feedback') && currentQ && (
             <div className="animate-fade-in w-full">
                <div className="mb-6">
                   <h2 className="text-2xl md:text-3xl font-heading font-black text-slate-800 mb-6">{currentQ.question}</h2>
                   
                   {currentQ.codeSnippet && (
                       <div className="bg-slate-900 rounded-2xl p-6 font-mono text-blue-300 text-lg shadow-lg overflow-x-auto border-4 border-slate-800 mb-8 whitespace-pre-wrap relative">
                           <div className="absolute top-0 left-0 w-full h-8 bg-slate-800 flex items-center px-4 gap-2 rounded-t-lg">
                               <div className="w-3 h-3 rounded-full bg-red-500"></div>
                               <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                               <div className="w-3 h-3 rounded-full bg-green-500"></div>
                               <span className="text-xs text-slate-400 ml-2 font-sans">main.py</span>
                           </div>
                           <div className="pt-6">
                               {currentQ.codeSnippet}
                           </div>
                       </div>
                   )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {currentQ.options.map((opt, i) => {
                       let btnClass = 'bg-white border-2 border-slate-200 text-slate-700 hover:border-academic-blue hover:bg-blue-50';
                       
                       if (gameState === 'feedback') {
                           if (opt === currentQ.correct) {
                               btnClass = 'bg-green-100 border-2 border-academic-green text-green-900 shadow-inner';
                           } else if (opt === selectedOption) {
                               btnClass = 'bg-red-100 border-2 border-academic-red text-red-900 opacity-80';
                           } else {
                               btnClass = 'bg-white border-2 border-slate-200 opacity-50 cursor-not-allowed';
                           }
                       }

                       return (
                           <button 
                               key={i}
                               onClick={() => handleAnswerClick(opt)}
                               disabled={gameState === 'feedback'}
                               className={`p-6 rounded-2xl text-left text-lg font-mono font-bold transition-all duration-300 ${btnClass}`}
                           >
                               {opt}
                           </button>
                       );
                   })}
                </div>
             </div>
          )}

          {/* RESULT SCREEN */}
          {gameState === 'result' && (
             <div className="academic-card p-12 text-center animate-fade-in shadow-xl">
                <div className="w-32 h-32 mx-auto rounded-full bg-yellow-100 border-4 border-academic-gold flex items-center justify-center text-6xl mb-6 shadow-lg shadow-yellow-200">
                    🏆
                </div>
                <h2 className="text-4xl font-heading font-black text-slate-800 mb-2">Challenge Complete!</h2>
                <p className="text-slate-500 text-lg mb-8">You answered {score} out of {questions.length} questions correctly.</p>

                <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10">
                    <div className="bg-slate-50 px-8 py-4 rounded-2xl border border-slate-200">
                        <div className="text-sm font-bold text-slate-400 uppercase mb-1">Accuracy</div>
                        <div className="text-3xl font-black font-mono text-slate-800">{Math.round((score/questions.length)*100)}%</div>
                    </div>
                    <div className="bg-orange-50 px-8 py-4 rounded-2xl border border-orange-200 shadow-sm shadow-orange-100">
                        <div className="text-sm font-bold text-orange-600/80 uppercase mb-1 flex items-center justify-center gap-1"><Zap size={16}/> XP Earned</div>
                        <div className="text-3xl font-black font-mono text-academic-orange">+{score * 10}</div>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <button onClick={() => navigate('/student/practice-arena')} className="academic-btn academic-btn-outline px-8 py-4">
                        Back to Arena
                    </button>
                    <button onClick={() => navigate('/student/adventure-map')} className="academic-btn academic-btn-primary px-8 py-4">
                        Continue Adventure
                    </button>
                </div>
             </div>
          )}
        </div>
      </div>

      {/* Feedback Footer Bar */}
      {gameState === 'feedback' && (
          <div className={`fixed bottom-0 left-0 w-full p-6 animate-slide-up border-t ${feedback.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} z-20`}>
              <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${feedback.isCorrect ? 'bg-academic-green text-white' : 'bg-academic-red text-white'}`}>
                          {feedback.isCorrect ? <Check size={24} /> : <ShieldAlert size={24} />}
                      </div>
                      <div>
                          <div className={`font-black text-xl mb-1 ${feedback.isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                              {feedback.isCorrect ? 'Excellent!' : 'Incorrect'}
                          </div>
                          <div className={`text-sm ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                              {feedback.text}
                          </div>
                      </div>
                  </div>
                  <button 
                      onClick={handleNext}
                      className={`academic-btn px-10 py-4 text-lg w-full md:w-auto ${feedback.isCorrect ? 'bg-academic-green text-white hover:bg-green-700' : 'bg-academic-red text-white hover:bg-red-700'}`}
                  >
                      {currentIndex + 1 === questions.length ? 'Finish' : 'Next Question'}
                  </button>
              </div>
          </div>
      )}

      {/* Global CSS for animations used here */}
      <style>{`
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
