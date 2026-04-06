import React from 'react';
import { useStudy } from '../context/StudyContext';
import { Calendar, Flame, RotateCcw } from 'lucide-react';

export const TopBar = () => {
  const { streak, resetAllProgress } = useStudy();
  
  const formatDate = () => {
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning, Scholar';
    if (hour < 18) return 'Good Afternoon, Scholar';
    return 'Good Evening, Scholar';
  };

  return (
    <header className="h-20 glass-card px-8 flex items-center justify-between mb-8">
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <p className="text-sm font-medium text-white/40">{getGreeting()}</p>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="font-semibold text-lg">{formatDate()}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 px-6 py-2 rounded-2xl bg-orange-500/10 border border-orange-500/20 shadow-lg shadow-orange-500/5">
          <div className="relative">
            <Flame className={`w-6 h-6 ${streak > 0 ? 'text-orange-500' : 'text-white/20'}`} />
            {streak > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full animate-ping" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-orange-500 tracking-wider">Streak</span>
            <span className="text-xl font-black leading-none">{streak} <span className="text-sm font-normal text-white/40">Days</span></span>
          </div>
        </div>

        <button 
          onClick={resetAllProgress}
          className="p-3 text-white/20 hover:text-red-400 hover:bg-white/5 rounded-xl transition-all duration-200 group"
          title="Reset Progress"
        >
          <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>
    </header>
  );
};
