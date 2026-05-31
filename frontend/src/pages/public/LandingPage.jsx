import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Gamepad2, TrendingUp, ShieldCheck, ArrowRight, Play } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-4 py-1.5 bg-academic-blue/10 text-academic-blue font-bold rounded-full text-sm mb-6 border border-academic-blue/20">
            Trusted by 500+ Schools Worldwide
          </div>
          <h1 className="text-5xl md:text-6xl font-heading font-black text-slate-800 leading-tight mb-6">
            Academic Python learning powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-academic-blue to-academic-violet">gamified missions.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
            The premium school-friendly SaaS platform that transforms coding into an exciting adventure for 8th-12th standard students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/register" className="academic-btn academic-btn-primary px-8 py-4 text-lg">
              Start Learning Free
            </Link>
            <Link to="/login" className="academic-btn academic-btn-outline px-8 py-4 text-lg gap-2">
              <Play size={20} /> View Demo
            </Link>
          </div>
        </div>
        
        <div className="relative">
           <div className="absolute inset-0 bg-gradient-to-tr from-academic-blue/20 to-academic-violet/20 rounded-3xl transform rotate-3 scale-105 blur-xl"></div>
           <div className="academic-card p-2 relative bg-white/80 backdrop-blur border-slate-200">
               <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" alt="Students Learning" className="rounded-xl w-full object-cover aspect-video" />
               <div className="absolute -bottom-6 -left-6 academic-card p-4 flex items-center gap-4 bg-white shadow-xl animate-bounce">
                   <div className="w-12 h-12 bg-academic-gold/20 rounded-full flex items-center justify-center text-academic-gold text-2xl">🏆</div>
                   <div>
                       <div className="font-bold text-slate-800">New Badge Earned!</div>
                       <div className="text-sm text-slate-500 font-mono">Python Champion</div>
                   </div>
               </div>
           </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-black text-slate-800 mb-4">Why PyQuest Academy?</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">We combine the structure of a premium academic curriculum with the engaging mechanics of the best gaming platforms.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="academic-card p-8 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-academic-blue/10 text-academic-blue rounded-2xl flex items-center justify-center mb-6">
                        <BookOpen size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-800">Structured Curriculum</h3>
                    <p className="text-slate-600">A clear, step-by-step roadmap from basic syntax to advanced projects, designed specifically for schools.</p>
                </div>
                <div className="academic-card p-8 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-academic-violet/10 text-academic-violet rounded-2xl flex items-center justify-center mb-6">
                        <Gamepad2 size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-800">20+ Gamified Modes</h3>
                    <p className="text-slate-600">Say goodbye to boring text editors. Battle bosses, fix bugs, and guess outputs to earn XP and coins.</p>
                </div>
                <div className="academic-card p-8 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-academic-teal/10 text-academic-teal rounded-2xl flex items-center justify-center mb-6">
                        <ShieldCheck size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-800">School Friendly SaaS</h3>
                    <p className="text-slate-600">Powerful dashboards for teachers to track class progress, assign missions, and view detailed analytical reports.</p>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
