import React, { useEffect, useState } from 'react';
import { Building, Users, CreditCard, Activity, Search } from 'lucide-react';
import { adminService } from '../../services/adminService';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminService.getDashboard().then(res => setStats(res.data.data));
  }, []);

  if (!stats) return <div className="text-slate-500">Loading admin data...</div>;

  return (
    <div className="max-w-7xl mx-auto h-full">
      <h1 className="text-3xl font-heading font-black text-slate-800 mb-8">Super Admin Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 border-l-4 border-l-blue-500">
            <div className="flex justify-between items-start">
               <div>
                   <div className="text-sm font-bold text-slate-500 uppercase">Total Schools</div>
                   <div className="text-3xl font-black text-slate-800 mt-2">{stats.totalSchools}</div>
               </div>
               <div className="p-3 bg-blue-50 rounded-lg text-blue-600"><Building size={24}/></div>
            </div>
         </div>
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 border-l-4 border-l-violet-500">
            <div className="flex justify-between items-start">
               <div>
                   <div className="text-sm font-bold text-slate-500 uppercase">Teachers</div>
                   <div className="text-3xl font-black text-slate-800 mt-2">{stats.totalTeachers}</div>
               </div>
               <div className="p-3 bg-violet-50 rounded-lg text-violet-600"><Users size={24}/></div>
            </div>
         </div>
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 border-l-4 border-l-orange-500">
            <div className="flex justify-between items-start">
               <div>
                   <div className="text-sm font-bold text-slate-500 uppercase">Active Students</div>
                   <div className="text-3xl font-black text-slate-800 mt-2">{stats.totalStudents}</div>
               </div>
               <div className="p-3 bg-orange-50 rounded-lg text-orange-600"><Activity size={24}/></div>
            </div>
         </div>
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 border-l-4 border-l-green-500">
            <div className="flex justify-between items-start">
               <div>
                   <div className="text-sm font-bold text-slate-500 uppercase">Subscriptions</div>
                   <div className="text-3xl font-black text-slate-800 mt-2">{stats.activeSubscriptions}</div>
               </div>
               <div className="p-3 bg-green-50 rounded-lg text-green-600"><CreditCard size={24}/></div>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
         <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">Recent Schools</h2>
            <button className="bg-academic-orange text-white px-4 py-2 rounded-lg font-bold text-sm shadow">Add New School</button>
         </div>
         
         <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-bold">
                    <th className="p-4">School Name</th>
                    <th className="p-4">Plan</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-700">Oakridge International</td>
                    <td className="p-4"><span className="bg-purple-100 text-purple-700 font-bold text-xs px-2 py-1 rounded">Premium</span></td>
                    <td className="p-4"><span className="text-green-600 font-bold text-xs bg-green-50 px-2 py-1 rounded-full border border-green-200">Active</span></td>
                    <td className="p-4 text-right text-blue-500 font-bold text-sm cursor-pointer">Manage</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-700">Springfield High</td>
                    <td className="p-4"><span className="bg-blue-100 text-blue-700 font-bold text-xs px-2 py-1 rounded">Standard</span></td>
                    <td className="p-4"><span className="text-green-600 font-bold text-xs bg-green-50 px-2 py-1 rounded-full border border-green-200">Active</span></td>
                    <td className="p-4 text-right text-blue-500 font-bold text-sm cursor-pointer">Manage</td>
                </tr>
            </tbody>
         </table>
      </div>
    </div>
  );
}
