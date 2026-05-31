import React, { useState } from 'react';
import { Trophy, Medal, Crown } from 'lucide-react';

export default function Leaderboard() {
  const [scope, setScope] = useState('Global');

  const leaderboard = [
    { rank: 1, name: 'Emma T.', xp: 4500, accuracy: 98, avatar: '👩‍🏫', isMe: false },
    { rank: 2, name: 'Lucas M.', xp: 3200, accuracy: 95, avatar: '👦', isMe: false },
    { rank: 3, name: 'Alex Student', xp: 2450, accuracy: 92, avatar: '🎓', isMe: true },
    { rank: 4, name: 'Sophia L.', xp: 2100, accuracy: 89, avatar: '👧', isMe: false },
    { rank: 5, name: 'Oliver K.', xp: 1950, accuracy: 85, avatar: '🧑', isMe: false },
    { rank: 6, name: 'Mia R.', xp: 1800, accuracy: 82, avatar: '👩', isMe: false },
    { rank: 7, name: 'James W.', xp: 1500, accuracy: 78, avatar: '👱', isMe: false }
  ];

  const getRankIcon = (rank) => {
      if(rank === 1) return <Crown className="text-academic-gold" size={24} />;
      if(rank === 2) return <Medal className="text-slate-400" size={24} />;
      if(rank === 3) return <Medal className="text-orange-700" size={24} />;
      return <span className="font-bold text-slate-400 w-6 text-center">{rank}</span>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-heading font-black text-slate-800 flex items-center gap-3">
            <Trophy size={32} className="text-academic-gold" />
            Leaderboard
          </h1>
          <p className="text-slate-500 font-bold text-sm mt-1">Compete with students to reach the top.</p>
        </div>
        <div className="flex bg-slate-200 p-1 rounded-xl">
           {['Global', 'School', 'Class'].map(s => (
               <button 
                 key={s}
                 onClick={() => setScope(s)}
                 className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${scope === s ? 'bg-white shadow text-academic-blue' : 'text-slate-500 hover:text-slate-700'}`}
               >{s}</button>
           ))}
        </div>
      </div>

      <div className="academic-card overflow-hidden">
         <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-bold">
                    <th className="p-4 w-20 text-center">Rank</th>
                    <th className="p-4">Student</th>
                    <th className="p-4 text-right">Accuracy</th>
                    <th className="p-4 text-right">Total XP</th>
                </tr>
            </thead>
            <tbody>
                {leaderboard.map((student) => (
                    <tr key={student.rank} className={`border-b border-slate-100 transition-colors ${student.isMe ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}>
                        <td className="p-4 flex justify-center items-center h-[72px]">
                            {getRankIcon(student.rank)}
                        </td>
                        <td className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-xl shadow-sm">
                                    {student.avatar}
                                </div>
                                <div>
                                    <div className={`font-bold ${student.isMe ? 'text-academic-blue' : 'text-slate-800'}`}>
                                        {student.name} {student.isMe && '(You)'}
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td className="p-4 text-right font-mono font-bold text-slate-600">
                            {student.accuracy}%
                        </td>
                        <td className="p-4 text-right">
                            <span className="font-mono font-bold text-academic-orange bg-orange-50 px-3 py-1 rounded-lg border border-orange-100">
                                {student.xp.toLocaleString()} XP
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}
