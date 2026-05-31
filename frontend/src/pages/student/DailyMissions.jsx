import React, { useEffect, useState } from 'react';
import { Trophy, Gift, Zap, CheckCircle2 } from 'lucide-react';
import apiClient from '../../services/apiClient';

export default function DailyMissions() {
  const [missions, setMissions] = useState([]);

  useEffect(() => {
    const fetchMissions = async () => {
      try {
        const res = await apiClient.get('/student/dashboard');
        // Re-using mock data from dashboard for missions list
        setMissions(res.data.data.dailyMissions);
      } catch (e) {
        console.error(e);
      }
    };
    fetchMissions();
  }, []);

  const claimReward = async (id) => {
      try {
         // Mocking claim
         setMissions(missions.map(m => m.id === id ? {...m, claimed: true} : m));
      } catch(e) {
         console.error(e);
      }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto h-full">
      <div className="mb-10 flex items-center gap-4">
        <div className="w-16 h-16 bg-academic-gold/10 rounded-2xl flex items-center justify-center border border-academic-gold/30">
            <Trophy size={32} className="text-academic-gold" />
        </div>
        <div>
            <h1 className="text-3xl font-heading font-black text-slate-800">Daily Missions</h1>
            <p className="text-slate-500 font-bold mt-1">Complete tasks to earn bonus XP before midnight.</p>
        </div>
      </div>

      <div className="space-y-6">
        {missions.map(mission => {
          const isComplete = mission.progress >= mission.target;
          return (
            <div key={mission.id} className={`academic-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 ${isComplete ? 'border-l-academic-green bg-green-50/30' : 'border-l-academic-blue'}`}>
              <div className="flex-1 w-full">
                <h3 className="font-bold text-lg mb-2 text-slate-800 flex items-center gap-2">
                    {mission.title}
                    {isComplete && <CheckCircle2 size={20} className="text-academic-green" />}
                </h3>
                <div className="flex items-center gap-4 mt-4">
                   <div className="w-full bg-slate-100 rounded-full h-3 border border-slate-200 flex-1 overflow-hidden">
                      <div 
                         className={`h-full rounded-full transition-all duration-500 ${isComplete ? 'bg-academic-green' : 'bg-academic-blue'}`} 
                         style={{ width: `${Math.min((mission.progress/mission.target)*100, 100)}%` }} 
                      />
                   </div>
                   <span className="font-mono text-sm font-bold text-slate-500">{mission.progress} / {mission.target}</span>
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-3 shrink-0 w-full md:w-auto">
                  <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100 text-academic-orange font-bold font-mono flex items-center gap-2 w-full justify-center">
                      <Zap size={18} /> +{mission.reward} XP
                  </div>
                  
                  {isComplete ? (
                      mission.claimed ? (
                          <div className="text-academic-green font-bold uppercase tracking-wider bg-green-50 w-full text-center py-2 rounded-xl border border-green-100">Claimed</div>
                      ) : (
                          <button onClick={() => claimReward(mission.id)} className="academic-btn academic-btn-success w-full py-2">Claim Reward</button>
                      )
                  ) : (
                      <div className="text-slate-400 font-bold uppercase tracking-wider text-sm text-center py-2">In Progress</div>
                  )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
