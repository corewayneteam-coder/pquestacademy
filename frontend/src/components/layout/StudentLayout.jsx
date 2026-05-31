import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Map as MapIcon, Gamepad2, Trophy, Medal, TrendingUp, Settings, LogOut, Store } from 'lucide-react';

export default function StudentLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/student/dashboard', icon: Home },
    { name: 'Adventure Map', path: '/student/adventure-map', icon: MapIcon },
    { name: 'Practice Arena', path: '/student/practice-arena', icon: Gamepad2 },
    { name: 'Daily Missions', path: '/student/daily-missions', icon: Trophy },
    { name: 'Achievements', path: '/student/achievements', icon: Medal },
    { name: 'Progress', path: '/student/progress', icon: TrendingUp },
    { name: 'Rewards', path: '/student/rewards', icon: Store },
  ];

  const handleLogout = () => {
    // Clear any auth token here
    navigate('/login');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-20">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-2xl font-heading font-black text-academic-blue tracking-tight">
            PyQuest<span className="text-academic-orange">Academy</span>
          </h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            const Icon = item.icon;
            
            return (
              <Link 
                key={item.name} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 ${
                  isActive 
                  ? 'bg-blue-50 text-academic-blue' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-academic-blue' : 'text-slate-400'} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-1">
          <Link to="/student/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors">
            <Settings size={18} className="text-slate-400" /> Settings
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-colors w-full text-left">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
         <Outlet />
      </main>
    </div>
  );
}
