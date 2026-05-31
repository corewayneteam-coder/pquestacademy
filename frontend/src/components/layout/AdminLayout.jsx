import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building, Users, BookOpen, Database, Shield, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Schools', path: '/admin/schools', icon: Building },
    { name: 'Teachers & Students', path: '/admin/users', icon: Users },
    { name: 'Content & Games', path: '/admin/content', icon: BookOpen },
    { name: 'Database', path: '/admin/database', icon: Database },
  ];

  const handleLogout = () => navigate('/login');

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col z-20">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-heading font-black text-white tracking-tight flex items-center gap-2">
            <Shield className="text-academic-orange"/> PyQuest<span className="text-academic-orange">Admin</span>
          </h1>
        </div>
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            const Icon = item.icon;
            return (
              <Link key={item.name} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-academic-orange text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
                <Icon size={20} className={isActive ? 'text-white' : 'text-slate-500'} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors w-full text-left"><LogOut size={18} /> Logout</button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto relative p-8">
         <Outlet />
      </main>
    </div>
  );
}
