import React, { useEffect, useState } from 'react';
import { Star, Lock, Calendar } from 'lucide-react';

export default function Achievements() {
  const badges = [
    { id: 1, name: 'First Code Run', icon: '🌟', unlocked: true, earned_date: '2026-05-30', desc: 'Run your first Python code.' },
    { id: 2, name: 'Bug Hunter', icon: '🐛', unlocked: true, earned_date: '2026-05-30', desc: 'Fix 10 syntax errors.' },
    { id: 3, name: 'Variable Hero', icon: '📦', unlocked: true, earned_date: '2026-05-30', desc: 'Master variables.' },
    { id: 4, name: 'Output Master', icon: '🖨️', unlocked: true, earned_date: '2026-05-30', desc: 'Guess 20 outputs correctly.' },
    { id: 5, name: 'String Wizard', icon: '🧵', unlocked: false, earned_date: null, desc: 'Complete the Strings world.' },
    { id: 6, name: 'Math Ninja', icon: '➗', unlocked: false, earned_date: null, desc: 'Aced math operators.' },
    { id: 7, name: 'Logic Explorer', icon: '⚖️', unlocked: false, earned_date: null, desc: 'Mastered if/else statements.' },
    { id: 8, name: 'Loop Legend', icon: '🔄', unlocked: false, earned_date: null, desc: 'Survive the Loop Boss.' },
    { id: 9, name: 'Boss Slayer', icon: '👹', unlocked: false, earned_date: null, desc: 'Defeat 5 Bosses.' },
    { id: 10, name: '7 Day Streak', icon: '🔥', unlocked: false, earned_date: null, desc: 'Login for 7 days in a row.' },
    { id: 11, name: 'Python Champion', icon: '👑', unlocked: false, earned_date: null, desc: 'Complete all worlds.' }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto h-full">
      <div className="mb-10 flex items-center gap-4">
        <div className="w-16 h-16 bg-academic-violet/10 rounded-2xl flex items-center justify-center border border-academic-violet/30">
            <Star size={32} className="text-academic-violet" />
        </div>
        <div>
            <h1 className="text-3xl font-heading font-black text-slate-800">Achievements</h1>
            <p className="text-slate-500 font-bold mt-1">Unlock badges to show off your Python mastery.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {badges.map(badge => (
              <div key={badge.id} className={`academic-card p-6 flex flex-col items-center text-center relative overflow-hidden group ${!badge.unlocked ? 'opacity-70 bg-slate-50' : 'hover:-translate-y-2'} transition-all duration-300`}>
                  {!badge.unlocked && <Lock size={20} className="absolute top-4 right-4 text-slate-300" />}
                  
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 border-4 shadow-sm ${badge.unlocked ? 'border-academic-gold bg-yellow-50 shadow-yellow-200' : 'border-slate-200 bg-white'}`}>
                      {badge.icon}
                  </div>
                  
                  <h3 className="font-bold text-slate-800 mb-1">{badge.name}</h3>
                  <p className="text-xs text-slate-500 mb-4">{badge.desc}</p>
                  
                  {badge.unlocked ? (
                      <p className="text-xs text-academic-green font-bold font-mono flex items-center gap-1 mt-auto bg-green-50 px-2 py-1 rounded-md"><Calendar size={12}/> {badge.earned_date}</p>
                  ) : (
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-auto">Locked</p>
                  )}
              </div>
          ))}
      </div>
    </div>
  );
}
