import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { Plus, Book, Trash2, LayoutDashboard, Calendar, BarChart2, Focus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics & Heatmap', icon: BarChart2 },
    { id: 'focus', label: 'Focus Mode', icon: Focus },
  ];

  return (
    <aside className="w-72 glass-card h-full flex flex-col p-6 hidden md:flex shrink-0">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
          <Book className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">StudyOS</h1>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar">
        <p className="text-xs font-semibold text-white/30 uppercase tracking-widest px-4 mb-4">Navigation</p>
        <div className="space-y-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary/20 text-white shadow-inner font-bold border border-primary/30' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="pt-6 mt-6 border-t border-white/5">
        <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl p-4 border border-indigo-500/20">
          <p className="text-xs text-indigo-300 font-medium mb-1">Study Tip</p>
          <p className="text-[11px] text-white/50 leading-relaxed italic">Consistency is the key to mastering any subject. One task at a time.</p>
        </div>
      </div>
    </aside>
  );
};
