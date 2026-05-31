import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, BarChart3, Settings, LogOut } from 'lucide-react';

export default function TeacherLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/teacher/dashboard', icon: LayoutDashboard },
    { name: 'My Students', path: '/teacher/students', icon: Users },
    { name: 'Classes', path: '/teacher/classes', icon: BookOpen },
    { name: 'Reports', path: '/teacher/reports', icon: BarChart3 },
  ];

  const handleLogout = () => navigate('/login');

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-20">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-2xl font-heading font-black text-slate-800 tracking-tight">
            PyQuest<span className="text-academic-violet">Teacher</span>
          </h1>
        </div>
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            const Icon = item.icon;
            return (
              <Link key={item.name} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-violet-50 text-academic-violet' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
                <Icon size={20} className={isActive ? 'text-academic-violet' : 'text-slate-400'} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-200 space-y-1">
          <Link to="/teacher/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50 transition-colors"><Settings size={18} /> Settings</Link>
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-colors w-full text-left"><LogOut size={18} /> Logout</button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto relative p-8">
         <Outlet />
      </main>
    </div>
  );
}
