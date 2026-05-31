import React, { useEffect, useState } from 'react';
import { Trophy, Star, Zap, Flame, Map, BookOpen, Target, ChevronRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../services/apiClient';

export default function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await apiClient.get('/student/dashboard');
        setData(response.data.data);
      } catch (error) {
        console.error('Error fetching dashboard', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={48} className="text-academic-blue animate-spin" />
      </div>
    );
  }

  const { student, stats, dailyMissions, recentBadges, weakTopics } = data;

  return (
    <div className="p-8 max-w-6xl mx-auto h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-heading font-black text-slate-800">Welcome back, {student.name}!</h1>
          <p className="text-slate-500 font-bold mt-1 text-sm">{student.rank} • Level {stats.level}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
            <Zap size={20} className="text-academic-orange" />
            <span className="font-bold font-mono text-slate-700">{stats.xp.toLocaleString()} XP</span>
          </div>
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
            <Star size={20} className="text-academic-gold" />
            <span className="font-bold font-mono text-slate-700">{stats.coins.toLocaleString()}</span>
          </div>
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
            <Flame size={20} className="text-academic-red" />
            <span className="font-bold font-mono text-slate-700">{stats.streak} Days</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Content (Left) */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          
          {/* Main Quest / Up Next */}
          <div className="academic-card p-8 border-l-4 border-l-academic-blue bg-gradient-to-r from-blue-50 to-white">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-academic-blue/10 flex items-center justify-center shrink-0">
                <Target size={32} className="text-academic-blue" />
              </div>
              <div className="flex-1">
                <h2 className="text-xs font-bold text-academic-blue uppercase tracking-wider mb-1">Up Next: Python Basics</h2>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Variables & Data Types</h3>
                <p className="text-slate-600 text-sm mb-6 max-w-lg">
                  Learn how to store data in memory and understand the building blocks of any Python application.
                </p>
                
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-mono bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-academic-orange font-bold flex items-center gap-1"><Zap size={14}/> +150 XP</span>
                  <span className="text-xs font-mono bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-academic-gold font-bold flex items-center gap-1"><Star size={14}/> +50 Coins</span>
                </div>

                <button 
                  onClick={() => navigate('/student/adventure-map')}
                  className="academic-btn academic-btn-primary px-8 py-3 flex items-center gap-2 text-sm w-fit"
                >
                  Continue Journey <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="academic-card p-6 flex flex-col items-start hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/student/adventure-map')}>
                <div className="w-12 h-12 bg-academic-violet/10 text-academic-violet rounded-xl flex items-center justify-center mb-4"><Map size={24}/></div>
                <h3 className="font-bold text-lg text-slate-800 mb-1">Adventure Map</h3>
                <p className="text-slate-500 text-sm mb-4">View your full Python roadmap.</p>
                <div className="w-full bg-slate-100 rounded-full h-2 mt-auto">
                    <div className="bg-academic-violet h-full rounded-full" style={{ width: '45%' }}></div>
                </div>
             </div>

             <div className="academic-card p-6 flex flex-col items-start hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/student/practice-arena')}>
                <div className="w-12 h-12 bg-academic-teal/10 text-academic-teal rounded-xl flex items-center justify-center mb-4"><BookOpen size={24}/></div>
                <h3 className="font-bold text-lg text-slate-800 mb-1">Practice Arena</h3>
                <p className="text-slate-500 text-sm mb-4">Play games to master specific topics.</p>
                
                <div className="mt-auto w-full space-y-2">
                   <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Suggested Focus</div>
                   <div className="flex gap-2">
                       {weakTopics.map(wt => (
                           <span key={wt.name} className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded font-mono font-bold border border-red-100">{wt.name}</span>
                       ))}
                   </div>
                </div>
             </div>
          </div>

        </div>

        {/* Sidebar Widgets (Right) */}
        <div className="space-y-6">
          
          {/* Daily Missions */}
          <div className="academic-card p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Trophy className="text-academic-gold"/> Daily Missions
                </h2>
                <button onClick={() => navigate('/student/daily-missions')} className="text-xs font-bold text-academic-blue hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              {dailyMissions.map(mission => (
                <div key={mission.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-bold text-slate-700">{mission.title}</span>
                    <span className="text-xs text-academic-blue font-mono font-bold">{mission.progress}/{mission.target}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 mb-2 overflow-hidden">
                    <div className="bg-academic-blue h-full rounded-full transition-all" style={{ width: `${(mission.progress/mission.target)*100}%` }}></div>
                  </div>
                  <div className="text-right text-xs text-academic-orange font-mono font-bold">+{mission.reward} XP</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Badges */}
          <div className="academic-card p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Star className="text-academic-violet"/> Badges
                </h2>
                <button onClick={() => navigate('/student/achievements')} className="text-xs font-bold text-academic-blue hover:underline">View All</button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
               {recentBadges.map(badge => (
                 <div key={badge.id} className="flex flex-col items-center gap-2 group min-w-[70px]">
                    <div className="w-14 h-14 rounded-full bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center text-2xl group-hover:border-academic-gold group-hover:shadow-md transition-all">
                      {badge.icon}
                    </div>
                    <span className="text-xs font-bold text-slate-500 text-center">{badge.title}</span>
                 </div>
               ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
