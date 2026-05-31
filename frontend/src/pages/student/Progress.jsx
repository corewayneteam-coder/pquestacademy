import React from 'react';
import { TrendingUp, Target, Crosshair, AlertCircle } from 'lucide-react';

export default function Progress() {
  const topics = [
    { name: 'Variables & Data', mastery: 95, gamesPlayed: 12 },
    { name: 'Basic Syntax', mastery: 90, gamesPlayed: 25 },
    { name: 'Strings', mastery: 65, gamesPlayed: 8 },
    { name: 'Math Operators', mastery: 85, gamesPlayed: 10 },
    { name: 'Conditions (If/Else)', mastery: 40, gamesPlayed: 5 },
    { name: 'Loops (For/While)', mastery: 10, gamesPlayed: 2 },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto h-full">
      <div className="mb-10 flex items-center gap-4">
        <div className="w-16 h-16 bg-academic-blue/10 rounded-2xl flex items-center justify-center border border-academic-blue/30">
            <TrendingUp size={32} className="text-academic-blue" />
        </div>
        <div>
            <h1 className="text-3xl font-heading font-black text-slate-800">Progress Report</h1>
            <p className="text-slate-500 font-bold mt-1">Track your topic mastery and accuracy.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="academic-card p-6 border-t-4 border-t-academic-blue flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-academic-blue"><Target size={24}/></div>
              <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Overall Accuracy</div>
                  <div className="text-2xl font-bold font-mono text-slate-800">92%</div>
              </div>
          </div>
          <div className="academic-card p-6 border-t-4 border-t-academic-green flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-academic-green"><Crosshair size={24}/></div>
              <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Questions Answered</div>
                  <div className="text-2xl font-bold font-mono text-slate-800">124</div>
              </div>
          </div>
          <div className="academic-card p-6 border-t-4 border-t-academic-red flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-academic-red"><AlertCircle size={24}/></div>
              <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Weakest Topic</div>
                  <div className="text-xl font-bold text-slate-800">Conditions</div>
              </div>
          </div>
      </div>

      <div className="academic-card p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Topic Mastery</h2>
          
          <div className="space-y-6">
              {topics.map(topic => {
                  let colorClass = 'bg-academic-green';
                  let bgClass = 'bg-green-50';
                  let textColor = 'text-academic-green';
                  
                  if(topic.mastery < 50) {
                      colorClass = 'bg-academic-red';
                      bgClass = 'bg-red-50';
                      textColor = 'text-academic-red';
                  } else if(topic.mastery < 80) {
                      colorClass = 'bg-academic-orange';
                      bgClass = 'bg-orange-50';
                      textColor = 'text-academic-orange';
                  }

                  return (
                      <div key={topic.name}>
                          <div className="flex justify-between items-end mb-2">
                              <div>
                                  <div className="font-bold text-slate-800">{topic.name}</div>
                                  <div className="text-xs text-slate-500">{topic.gamesPlayed} games played</div>
                              </div>
                              <div className={`font-mono font-bold px-2 py-1 rounded border border-transparent ${bgClass} ${textColor} text-sm`}>
                                  {topic.mastery}% Mastery
                              </div>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                              <div className={`h-full rounded-full transition-all ${colorClass}`} style={{ width: `${topic.mastery}%` }}></div>
                          </div>
                      </div>
                  )
              })}
          </div>
      </div>
    </div>
  );
}
