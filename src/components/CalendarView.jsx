import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { ChevronLeft, ChevronRight, Plus, CheckCircle2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CalendarView = () => {
  const { tasks, subjects, addTask, toggleTaskCompletion, removeTask } = useStudy();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('Medium');

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const getDaysArray = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      // Adjust timezone offset issue
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim() && selectedSubjectId) {
      addTask(newTaskTitle, selectedSubjectId, selectedPriority, selectedDateStr);
      setNewTaskTitle('');
      setIsAdding(false);
    }
  };

  const selectedDateTasks = tasks.filter(t => t.date === selectedDateStr);

  return (
    <div className="flex-1 flex flex-col md:flex-row gap-8 overflow-hidden">
      {/* Calendar Grid */}
      <div className="flex-1 glass-card p-6 flex flex-col h-full shrink-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 hover:bg-white/10 rounded-lg"><ChevronLeft /></button>
            <button onClick={nextMonth} className="p-2 hover:bg-white/10 rounded-lg"><ChevronRight /></button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-center text-xs font-bold text-white/40 uppercase py-2">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 flex-1 overflow-y-auto no-scrollbar pb-4 content-start">
          {getDaysArray().map((dateStr, index) => {
            if (!dateStr) return <div key={`empty-${index}`} className="min-h-[80px] bg-transparent" />;
            
            const dayTasks = tasks.filter(t => t.date === dateStr);
            const isSelected = dateStr === selectedDateStr;
            const isToday = dateStr === new Date().toISOString().split('T')[0];

            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDateStr(dateStr)}
                className={`min-h-[80px] p-2 rounded-xl border flex flex-col items-start transition-all ${
                  isSelected ? 'bg-primary/20 border-primary' : 
                  isToday ? 'bg-white/10 border-white/30' : 'bg-white/5 border-transparent hover:bg-white/10'
                }`}
              >
                <span className={`text-sm font-bold mb-1 ${isToday ? 'text-primary' : ''}`}>
                  {parseInt(dateStr.split('-')[2])}
                </span>
                
                <div className="flex flex-wrap gap-1 mt-auto">
                  {dayTasks.slice(0, 3).map(t => (
                    <div key={t.id} className={`w-2 h-2 rounded-full ${t.completed ? 'bg-green-400' : 'bg-orange-400'}`} />
                  ))}
                  {dayTasks.length > 3 && <span className="text-[8px] text-white/50">+{dayTasks.length - 3}</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Agenda */}
      <div className="w-96 glass-card p-6 flex flex-col h-full shrink-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold">Agenda</h3>
            <p className="text-sm text-white/50">{new Date(selectedDateStr).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
          </div>
          <button onClick={() => setIsAdding(true)} className="p-2 bg-primary/20 text-primary hover:bg-primary/30 rounded-lg">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 no-scrollbar pr-2">
          <AnimatePresence>
            {selectedDateTasks.length === 0 ? (
               <p className="text-white/40 text-center italic py-10">No tasks for this day.</p>
            ) : (
              selectedDateTasks.map(task => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  key={task.id}
                  className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-start gap-3 group"
                >
                  <button onClick={() => toggleTaskCompletion(task.id)} className="mt-0.5">
                    {task.completed ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <Circle className="w-5 h-5 text-white/30" />}
                  </button>
                  <div className="flex-1">
                    <p className={`text-sm ${task.completed ? 'line-through text-white/30' : 'text-white'}`}>{task.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9px] uppercase tracking-wider text-primary font-bold">
                        {subjects.find(s => s.id === task.subjectId)?.name || 'General'}
                      </span>
                      {!task.completed && (
                        <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded border ${
                          task.priority === 'High' ? 'text-red-400 bg-red-400/10 border-red-400/20' :
                          task.priority === 'Low' ? 'text-blue-400 bg-blue-400/10 border-blue-400/20' :
                          'text-orange-400 bg-orange-400/10 border-orange-400/20'
                        }`}>
                          {task.priority || 'Medium'}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-md glass-card p-8 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Plan Task for {selectedDateStr}</h3>
              <form onSubmit={handleAddTask} className="space-y-4">
                <input
                  required autoFocus type="text" placeholder="Task title..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50"
                  value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <select
                  required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white appearance-none"
                  value={selectedSubjectId} onChange={(e) => setSelectedSubjectId(e.target.value)}
                >
                  <option value="">Select a subject</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <select
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white appearance-none"
                  value={selectedPriority} onChange={(e) => setSelectedPriority(e.target.value)}
                >
                  <option value="High" className="text-red-400">High Priority</option>
                  <option value="Medium" className="text-orange-400">Medium Priority</option>
                  <option value="Low" className="text-blue-400">Low Priority</option>
                </select>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setIsAdding(false)} className="flex-1 btn-secondary justify-center py-3">Cancel</button>
                  <button type="submit" disabled={!newTaskTitle || !selectedSubjectId} className="flex-[2] btn-primary justify-center py-3">Add Task</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
