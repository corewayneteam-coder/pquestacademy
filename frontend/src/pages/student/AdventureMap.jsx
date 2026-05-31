import React, { useEffect, useState } from 'react';
import { Map as MapIcon, Lock, Play, CheckCircle2, Loader2, Star, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../services/apiClient';

export default function AdventureMap() {
  const navigate = useNavigate();
  const [worlds, setWorlds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMap = async () => {
      try {
        const response = await apiClient.get('/student/adventure-map');
        setWorlds(response.data.data.worlds);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMap();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={48} className="text-academic-violet animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto h-full">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-heading font-black text-slate-800 flex items-center gap-3">
            <MapIcon size={32} className="text-academic-violet" />
            Adventure Map
          </h1>
          <p className="text-slate-500 font-bold text-sm mt-1">Conquer structured worlds to master Python.</p>
        </div>
      </div>

      <div className="space-y-10 pb-12 relative">
        {/* Connection Line */}
        <div className="absolute left-[39px] top-10 bottom-10 w-1 bg-slate-200 z-0 hidden md:block"></div>

        {worlds.map((world, wIndex) => {
            const isLocked = world.status === 'locked';
            
            return (
              <div key={world.id} className={`relative z-10 flex flex-col md:flex-row gap-8 ${isLocked ? 'opacity-60 grayscale' : ''}`}>
                
                {/* World Number Bubble */}
                <div className="hidden md:flex flex-col items-center shrink-0">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-heading font-black border-4 shadow-sm bg-white ${isLocked ? 'border-slate-300 text-slate-400' : 'border-academic-violet text-academic-violet shadow-violet-200'}`}>
                        {world.id}
                    </div>
                </div>

                {/* World Content Card */}
                <div className="academic-card p-6 flex-1 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-1">{world.title}</h2>
                            <p className="text-slate-500 text-sm">{world.description}</p>
                        </div>
                        {isLocked ? (
                            <div className="bg-slate-100 p-2 rounded-xl text-slate-400"><Lock size={20}/></div>
                        ) : (
                            <div className="text-right">
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Progress</div>
                                <div className="font-mono font-bold text-academic-blue">{world.completedLevels}/{world.totalLevels} Levels</div>
                            </div>
                        )}
                    </div>
                    
                    <div className="flex gap-4 mb-6">
                        <span className="text-xs font-bold bg-orange-50 text-academic-orange px-2 py-1 rounded-md border border-orange-100 flex items-center gap-1"><Zap size={12}/> {world.xp_reward} XP</span>
                        <span className="text-xs font-bold bg-yellow-50 text-academic-gold px-2 py-1 rounded-md border border-yellow-100 flex items-center gap-1"><Star size={12}/> {world.coin_reward} Coins</span>
                    </div>

                    {world.levels && world.levels.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {world.levels.map(level => {
                                let bgClass = 'bg-slate-50 border-slate-200 text-slate-500';
                                if (level.status === 'completed') bgClass = 'bg-green-50 border-green-200 text-green-700';
                                if (level.status === 'available') bgClass = 'bg-blue-50 border-blue-200 text-blue-700 hover:-translate-y-1 cursor-pointer hover:shadow-md';

                                return (
                                    <div 
                                        key={level.id} 
                                        onClick={() => (level.status === 'available' || level.status === 'completed') && navigate(`/student/game/${level.id}`)}
                                        className={`p-3 rounded-xl border transition-all ${bgClass}`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">{level.topic}</span>
                                            {level.status === 'completed' && <CheckCircle2 size={14} className="text-academic-green" />}
                                            {level.status === 'locked' && <Lock size={14} className="opacity-50" />}
                                            {level.status === 'available' && <Play size={14} className="text-academic-blue" />}
                                        </div>
                                        <div className={`font-bold text-sm ${level.isBoss ? 'text-academic-orange uppercase' : ''}`}>{level.title}</div>
                                        <div className="text-xs font-mono opacity-70 mt-1">{level.type}</div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="text-center p-6 border-2 border-dashed border-slate-200 rounded-xl">
                            <Lock className="mx-auto text-slate-300 mb-2" size={24}/>
                            <p className="text-slate-500 text-sm font-bold">Complete previous worlds to reveal levels.</p>
                        </div>
                    )}
                </div>
              </div>
            )
        })}
      </div>
    </div>
  );
}
