import React from 'react';
import { Hammer } from 'lucide-react';

export default function PlaceholderPage({ title }) {
  return (
    <div className="p-8 max-w-4xl mx-auto min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mb-6 border border-slate-200 shadow-inner">
        <Hammer size={48} className="text-academic-blue animate-pulse" />
      </div>
      <h1 className="text-4xl font-heading font-black mb-4 text-slate-800">{title}</h1>
      <p className="text-slate-500 font-mono text-lg max-w-md">
        This area of PyQuest Academy is currently under construction.
      </p>
    </div>
  );
}
