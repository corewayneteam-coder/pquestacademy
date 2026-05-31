import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function PublicLayout() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-academic-blue rounded-xl flex items-center justify-center text-white shadow-md">
                <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-heading font-black text-slate-800 tracking-tight">
              PyQuest<span className="text-academic-orange">Academy</span>
            </h1>
          </Link>
          
          <nav className="hidden md:flex gap-8 font-bold text-slate-600">
            <Link to="/features" className="hover:text-academic-blue transition-colors">Features</Link>
            <Link to="/pricing" className="hover:text-academic-blue transition-colors">Pricing</Link>
            <Link to="/about" className="hover:text-academic-blue transition-colors">About Us</Link>
          </nav>
          
          <div className="flex gap-4">
            <Link to="/login" className="px-6 py-2.5 font-bold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">Log in</Link>
            <Link to="/register" className="academic-btn academic-btn-primary px-6 py-2.5">Sign up</Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h2 className="text-xl font-heading font-black text-slate-800 mb-4">PyQuest<span className="text-academic-orange">Academy</span></h2>
                <p className="text-slate-500 text-sm">Empowering students to learn Python through gamified academic adventures.</p>
            </div>
            <div>
                <h3 className="font-bold mb-4">Product</h3>
                <ul className="space-y-2 text-slate-500 text-sm">
                    <li>Features</li>
                    <li>Pricing</li>
                    <li>For Schools</li>
                </ul>
            </div>
            <div>
                <h3 className="font-bold mb-4">Company</h3>
                <ul className="space-y-2 text-slate-500 text-sm">
                    <li>About Us</li>
                    <li>Careers</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div>
                <h3 className="font-bold mb-4">Legal</h3>
                <ul className="space-y-2 text-slate-500 text-sm">
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                </ul>
            </div>
        </div>
      </footer>
    </div>
  );
}
