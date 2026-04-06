import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { CheckCircle2, Circle, Plus, Trash2, CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TodayTasks = () => {
  const { tasks, today, toggleTaskCompletion, removeTask, addTask, subjects } = useStudy();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('Medium');
  const [isAdding, setIsAdding] = useState(false);

  const todayTasks = tasks.filter(t => t.date === today);
  const completedCount = todayTasks.filter(t => t.completed).length;
  const totalCount = todayTasks.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim() && selectedSubjectId) {
      addTask(newTaskTitle, selectedSubjectId, selectedPriority);
      setNewTaskTitle('');
      setSelectedPriority('Medium');
      setIsAdding(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Today's Focus</h2>
          <p className="text-white/40 flex items-center gap-2">
            <CalendarDays className="w-4 h-4" />
            {completedCount} of {totalCount} tasks completed
          </p>
        </div>
        
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-primary"
        >
          <Plus className="w-5 h-5" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {todayTasks.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card py-20 flex flex-col items-center justify-center text-center px-10 border-dashed border-white/10"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-white/10" />
              </div>
              <h3 className="text-xl font-semibold text-white/50 mb-2">No tasks for today</h3>
              <p className="text-white/20 max-w-xs italic">"The secret of getting ahead is getting started." — Mark Twain</p>
            </motion.div>
          ) : (
            todayTasks.map((task) => {
              const subjectName = subjects.find(s => s.id === task.subjectId)?.name || 'General';
              return (
                <motion.div
                  layout
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`glass-card p-5 flex items-center justify-between group relative overflow-hidden ${
                    task.completed ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <button 
                      onClick={() => toggleTaskCompletion(task.id)}
                      className="transition-transform active:scale-90"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-white/20 hover:text-primary transition-colors" />
                      )}
                    </button>
                    
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className={`text-lg transition-all duration-300 ${
                          task.completed ? 'line-through text-white/20' : 'text-white'
                        }`}>
                          {task.title}
                        </span>
                        {!task.completed && (
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${
                            task.priority === 'High' ? 'text-red-400 bg-red-400/10 border-red-400/20' :
                            task.priority === 'Low' ? 'text-blue-400 bg-blue-400/10 border-blue-400/20' :
                            'text-orange-400 bg-orange-400/10 border-orange-400/20'
                          }`}>
                            {task.priority || 'Medium'}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-primary font-medium tracking-wide uppercase">{subjectName}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => removeTask(task.id)}
                    className="p-2 text-white/0 group-hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  
                  {task.completed && (
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      className="absolute bottom-0 left-0 h-[2px] bg-green-400/30"
                    />
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-md glass-card p-8 border border-white/20 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Create New Task</h3>
              <form onSubmit={handleAddTask} className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-white/40 uppercase mb-2 block tracking-wider">Title</label>
                  <input
                    autoFocus
                    required
                    type="text"
                    placeholder="E.g., Solve 10 calculus problems"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-primary/50 text-white"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="text-xs font-bold text-white/40 uppercase mb-2 block tracking-wider">Subject</label>
                  <select
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 appearance-none"
                    value={selectedSubjectId}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                  >
                    <option value="" className="bg-background">Select a subject</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id} className="bg-background">{s.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="text-xs font-bold text-white/40 uppercase mb-2 block tracking-wider">Priority</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 appearance-none"
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                  >
                    <option value="High" className="bg-background text-red-400">High Priority</option>
                    <option value="Medium" className="bg-background text-orange-400">Medium Priority</option>
                    <option value="Low" className="bg-background text-blue-400">Low Priority</option>
                  </select>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsAdding(false)}
                    className="flex-1 btn-secondary justify-center py-3"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={!newTaskTitle || !selectedSubjectId}
                    className="flex-[2] btn-primary justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Create Task
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
