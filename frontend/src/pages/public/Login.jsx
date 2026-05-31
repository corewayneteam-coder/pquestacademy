import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../services/apiClient';
import { BookOpen, User, GraduationCap, Shield } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async (email, password) => {
    setLoading(true);
    try {
      const response = await apiClient.post('/login', { email, password });
      const { user } = response.data.data;
      
      // Route based on role
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'teacher') navigate('/teacher/dashboard');
      else navigate('/student/dashboard');

    } catch (error) {
      console.error(error);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex items-center justify-center py-12 px-6">
      <div className="academic-card max-w-md w-full p-8 shadow-xl border-slate-200">
        
        <div className="text-center mb-8">
            <div className="w-16 h-16 bg-academic-blue rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-blue-500/30">
                <BookOpen size={32} />
            </div>
            <h2 className="text-2xl font-heading font-black text-slate-800">Welcome Back</h2>
            <p className="text-slate-500 mt-1">Select a demo role to experience the platform.</p>
        </div>

        <div className="space-y-4">
            <button 
                disabled={loading}
                onClick={() => handleDemoLogin('student@pyquest.test', 'password')}
                className="w-full academic-btn academic-btn-outline p-4 flex items-center justify-between group"
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-academic-blue/10 text-academic-blue flex items-center justify-center group-hover:bg-academic-blue group-hover:text-white transition-colors">
                        <User size={20} />
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-slate-800">Login as Student</div>
                        <div className="text-xs text-slate-500 font-mono">student@pyquest.test</div>
                    </div>
                </div>
            </button>

            <button 
                disabled={loading}
                onClick={() => handleDemoLogin('teacher@pyquest.test', 'password')}
                className="w-full academic-btn academic-btn-outline p-4 flex items-center justify-between group"
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-academic-violet/10 text-academic-violet flex items-center justify-center group-hover:bg-academic-violet group-hover:text-white transition-colors">
                        <GraduationCap size={20} />
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-slate-800">Login as Teacher</div>
                        <div className="text-xs text-slate-500 font-mono">teacher@pyquest.test</div>
                    </div>
                </div>
            </button>

            <button 
                disabled={loading}
                onClick={() => handleDemoLogin('admin@pyquest.test', 'password')}
                className="w-full academic-btn academic-btn-outline p-4 flex items-center justify-between group"
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-academic-orange/10 text-academic-orange flex items-center justify-center group-hover:bg-academic-orange group-hover:text-white transition-colors">
                        <Shield size={20} />
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-slate-800">Login as Admin</div>
                        <div className="text-xs text-slate-500 font-mono">admin@pyquest.test</div>
                    </div>
                </div>
            </button>
        </div>

        {loading && <div className="text-center text-sm text-academic-blue mt-6 font-bold animate-pulse">Authenticating...</div>}

      </div>
    </div>
  );
}
