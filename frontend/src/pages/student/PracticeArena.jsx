import React, { useState } from 'react';
import { Search, Gamepad2, Play, Zap, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PracticeArena() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const gameTypes = [
    { id: 'output', title: 'Output Guess', icon: '🔍', desc: 'Guess the exact code output', topic: 'Print', difficulty: 'Beginner', xp: 50, coins: 10 },
    { id: 'bugfix', title: 'Bug Fix Challenge', icon: '🐛', desc: 'Find and fix syntax errors', topic: 'Syntax', difficulty: 'Intermediate', xp: 75, coins: 15 },
    { id: 'fillcode', title: 'Fill in the Code', icon: '🧩', desc: 'Complete missing snippets', topic: 'Syntax', difficulty: 'Beginner', xp: 50, coins: 10 },
    { id: 'quiz', title: 'Python Quiz Battle', icon: '⚔️', desc: 'Fast-paced multiple choice', topic: 'Theory', difficulty: 'Beginner', xp: 40, coins: 10 },
    { id: 'truefalse', title: 'True or False', icon: '⚖️', desc: 'Validate concept statements', topic: 'Logic', difficulty: 'Beginner', xp: 30, coins: 5 },
    { id: 'match', title: 'Match the Concept', icon: '🔗', desc: 'Match terms to meanings', topic: 'Theory', difficulty: 'Beginner', xp: 50, coins: 10 },
    { id: 'builder', title: 'Code Block Builder', icon: '🏗️', desc: 'Arrange shuffled code blocks', topic: 'Logic', difficulty: 'Intermediate', xp: 100, coins: 20 },
    { id: 'sprint', title: 'Syntax Sprint', icon: '🏃', desc: 'Rapid short syntax questions', topic: 'Syntax', difficulty: 'Intermediate', xp: 80, coins: 15 },
    { id: 'detective', title: 'Debug Detective', icon: '🕵️', desc: 'Identify the error type', topic: 'Debugging', difficulty: 'Advanced', xp: 120, coins: 25 },
    { id: 'predictvar', title: 'Predict the Variable', icon: '📦', desc: 'Predict variable state', topic: 'Variables', difficulty: 'Beginner', xp: 60, coins: 15 },
    { id: 'strings', title: 'String Master', icon: '🧵', desc: 'Strings, quotes, methods', topic: 'Strings', difficulty: 'Intermediate', xp: 70, coins: 15 },
    { id: 'math', title: 'Math Code Game', icon: '➗', desc: 'Arithmetic operators', topic: 'Math', difficulty: 'Beginner', xp: 50, coins: 10 },
    { id: 'ifelse', title: 'If Else Path', icon: '🔀', desc: 'Predict condition logic', topic: 'Conditions', difficulty: 'Intermediate', xp: 80, coins: 20 },
    { id: 'loops', title: 'Loop Counter', icon: '🔄', desc: 'Predict loop iterations', topic: 'Loops', difficulty: 'Intermediate', xp: 90, coins: 20 },
    { id: 'lists', title: 'List Index Game', icon: '📋', desc: 'Access list elements', topic: 'Lists', difficulty: 'Beginner', xp: 60, coins: 15 },
    { id: 'functions', title: 'Function Fighter', icon: '🥊', desc: 'Predict return values', topic: 'Functions', difficulty: 'Advanced', xp: 150, coins: 30 },
    { id: 'boss', title: 'Boss Challenge', icon: '👹', desc: 'Mixed topic rigorous test', topic: 'Boss', difficulty: 'Advanced', xp: 200, coins: 50 },
    { id: 'battle', title: 'Battle Arena', icon: '⚔️', desc: 'Health-based survival quiz', topic: 'Mixed', difficulty: 'Intermediate', xp: 150, coins: 25 },
    { id: 'daily', title: 'Daily Challenge', icon: '📅', desc: '5 mixed questions of the day', topic: 'Mixed', difficulty: 'Beginner', xp: 100, coins: 20 },
    { id: 'championship', title: 'Final Championship', icon: '👑', desc: 'The ultimate Python test', topic: 'Mixed', difficulty: 'Advanced', xp: 500, coins: 100 }
  ];

  const filters = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Print', 'Variables', 'Strings', 'Math', 'Conditions', 'Loops', 'Lists', 'Functions', 'Boss'];

  const filteredGames = gameTypes.filter(g => {
      const matchFilter = filter === 'All' ? true : (g.difficulty === filter || g.topic === filter);
      const matchSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) || g.topic.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-heading font-black text-slate-800 flex items-center gap-3">
            <Gamepad2 size={32} className="text-academic-blue" />
            Practice Arena
          </h1>
          <p className="text-slate-500 font-bold text-sm mt-1">Play specific game modes to master concepts.</p>
        </div>
        
        <div className="relative w-full md:w-auto">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search games or topics..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white border-2 border-slate-200 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:border-academic-blue w-full md:w-80 shadow-sm"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {filters.map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap px-5 py-2 rounded-xl font-bold transition-all ${
              filter === f 
              ? 'bg-academic-blue text-white shadow-md' 
              : 'bg-white border border-slate-200 text-slate-600 hover:border-academic-blue hover:text-academic-blue'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredGames.map(game => {
          let diffColor = 'text-green-600 bg-green-50 border-green-200';
          if(game.difficulty === 'Intermediate') diffColor = 'text-orange-600 bg-orange-50 border-orange-200';
          if(game.difficulty === 'Advanced') diffColor = 'text-red-600 bg-red-50 border-red-200';

          return (
            <div key={game.id} className="academic-card p-6 flex flex-col hover:-translate-y-1 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                  <div className="w-14 h-14 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-3xl shadow-sm group-hover:bg-blue-50 transition-colors">
                      {game.icon}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${diffColor}`}>
                      {game.difficulty}
                  </span>
              </div>
              
              <h3 className="font-bold text-lg text-slate-800 mb-1">{game.title}</h3>
              <p className="text-sm text-slate-500 mb-6 flex-1">{game.desc}</p>
              
              <div className="grid grid-cols-2 gap-2 mb-6">
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col items-center justify-center text-center">
                      <Zap size={16} className="text-academic-orange mb-1"/>
                      <span className="text-xs font-bold text-slate-600">{game.xp} XP</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col items-center justify-center text-center">
                      <Star size={16} className="text-academic-gold mb-1"/>
                      <span className="text-xs font-bold text-slate-600">{game.coins} Coins</span>
                  </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-1 rounded">{game.topic}</span>
                <button 
                  onClick={() => navigate(`/student/game/${game.id}`)}
                  className="academic-btn academic-btn-primary px-4 py-2 text-sm gap-2"
                >
                  <Play size={14} /> Start
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
