import React, { useEffect, useState } from 'react';
import { Users, BookOpen, BarChart3, TrendingUp, Search } from 'lucide-react';
import { teacherService } from '../../services/teacherService';

export default function TeacherDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    teacherService.getDashboard().then(res => setStats(res.data.data));
  }, []);

  if (!stats) return <div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-4 py-1"><div className="h-4 bg-slate-200 rounded w-3/4"></div><div className="space-y-2"><div className="h-4 bg-slate-200 rounded"></div><div className="h-4 bg-slate-200 rounded w-5/6"></div></div></div></div>;

  return (
    <div className="max-w-6xl mx-auto h-full">
      <h1 className="text-3xl font-heading font-black text-slate-800 mb-8">Teacher Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         <div className="academic-card p-6 border-t-4 border-t-academic-blue">
            <div className="text-sm font-bold text-slate-500 uppercase">Total Students</div>
            <div className="text-3xl font-black text-slate-800 mt-2">{stats.totalStudents}</div>
         </div>
         <div className="academic-card p-6 border-t-4 border-t-academic-green">
            <div className="text-sm font-bold text-slate-500 uppercase">Class Progress</div>
            <div className="text-3xl font-black text-slate-800 mt-2">{stats.classProgress}%</div>
         </div>
         <div className="academic-card p-6 border-t-4 border-t-academic-violet">
            <div className="text-sm font-bold text-slate-500 uppercase">Avg Accuracy</div>
            <div className="text-3xl font-black text-slate-800 mt-2">{stats.averageAccuracy}%</div>
         </div>
         <div className="academic-card p-6 border-t-4 border-t-academic-orange">
            <div className="text-sm font-bold text-slate-500 uppercase">Assignments</div>
            <div className="text-3xl font-black text-slate-800 mt-2">{stats.activeAssignments} Active</div>
         </div>
      </div>

      <div className="academic-card p-8">
         <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">Student Progress Overview</h2>
            <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search student..." className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-academic-violet" />
            </div>
         </div>
         
         <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-bold">
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Level</th>
                    <th className="p-4">Accuracy</th>
                    <th className="p-4">Weak Topic</th>
                </tr>
            </thead>
            <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-700">Alex Student</td>
                    <td className="p-4 font-mono">8</td>
                    <td className="p-4"><span className="text-academic-green font-bold bg-green-50 px-2 py-1 rounded">92%</span></td>
                    <td className="p-4 text-sm text-slate-500">Conditions</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-700">Emma T.</td>
                    <td className="p-4 font-mono">12</td>
                    <td className="p-4"><span className="text-academic-green font-bold bg-green-50 px-2 py-1 rounded">98%</span></td>
                    <td className="p-4 text-sm text-slate-500">Dictionaries</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-700">Lucas M.</td>
                    <td className="p-4 font-mono">5</td>
                    <td className="p-4"><span className="text-academic-red font-bold bg-red-50 px-2 py-1 rounded">64%</span></td>
                    <td className="p-4 text-sm text-slate-500 font-bold text-red-500">Loops</td>
                </tr>
            </tbody>
         </table>
      </div>
    </div>
  );
}
