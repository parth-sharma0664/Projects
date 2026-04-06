import React from 'react';
import { useStudy } from '../context/StudyContext';
import { PomodoroTimer } from './PomodoroTimer';
import { X, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FocusMode = ({ exitFocusMode }) => {
  const { tasks, today, toggleTaskCompletion } = useStudy();

  // Find the single most urgent task (Highest priority incomplete task for today)
  const focusTask = tasks
    .filter(t => t.date === today && !t.completed)
    .sort((a, b) => {
      const pmap = { High: 3, Medium: 2, Low: 1 };
      return (pmap[b.priority] || 2) - (pmap[a.priority] || 2);
    })[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-8 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-red-500/10 rounded-full blur-[200px] -z-10 pointer-events-none" />

      <button 
        onClick={exitFocusMode}
        className="absolute top-8 right-8 p-4 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all group"
      >
        <X className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      <div className="w-full max-w-2xl flex flex-col items-center justify-center gap-12">
        <h2 className="text-sm font-bold text-white/40 uppercase tracking-widest text-center">Immersive Focus</h2>

        <div className="w-full transform scale-125">
          <PomodoroTimer />
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-4" />

        <div className="w-full flex justify-center">
          <AnimatePresence mode="popLayout">
            {focusTask ? (
              <motion.div
                key={focusTask.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                className="w-full glass-card p-10 flex items-center justify-between border-primary/30 bg-primary/5"
              >
                <div className="flex flex-col">
                  <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Current Target</span>
                  <p className="text-3xl font-black text-white">{focusTask.title}</p>
                </div>
                
                <button 
                  onClick={() => toggleTaskCompletion(focusTask.id)}
                 className="p-6 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white rounded-2xl transition-all duration-300 border border-green-500/20 group"
                >
                  <CheckCircle2 className="w-10 h-10 group-hover:scale-110 transition-transform" />
                </button>
              </motion.div>
            ) : (
               <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
               >
                 <p className="text-2xl font-bold text-white/50 mb-4">No pending tasks for today.</p>
                 <button onClick={exitFocusMode} className="btn-secondary mx-auto">Return to Dashboard <ChevronRight className="w-4 h-4"/></button>
               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
