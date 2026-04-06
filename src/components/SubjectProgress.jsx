import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { Plus, Check, Circle, ChevronRight, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SubjectProgress = ({ subjectId }) => {
  const { subjects, getSubjectProgress, toggleTopicCompletion, addTopic } = useStudy();
  const [newTopicName, setNewTopicName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const subject = subjects.find(s => s.id === subjectId);
  if (!subject) {
    return (
      <div className="w-full glass-card shrink-0 p-6 flex flex-col items-center justify-center text-center hidden xl:flex">
        <BookOpen className="w-12 h-12 text-white/10 mb-4" />
        <p className="text-white/40 italic text-sm">Select a subject from the sidebar to view detailed progress.</p>
      </div>
    );
  }

  const progress = getSubjectProgress(subject.id);

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (newTopicName.trim()) {
      addTopic(subject.id, newTopicName.trim());
      setNewTopicName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="w-full glass-card shrink-0 p-6 flex flex-col hidden xl:flex flex-1 min-h-[300px]">
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2 truncate">{subject.name}</h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-white/40">Total Progress</span>
          <span className="text-sm font-bold text-primary">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-6">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-primary to-secondary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest">Topics</h4>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="p-1 hover:bg-white/5 rounded-md text-white/40 hover:text-white transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 mb-6">
          <AnimatePresence mode="popLayout">
            {subject.topics.map((topic) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="group flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                onClick={() => toggleTopicCompletion(subject.id, topic.id)}
              >
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-300 ${
                  topic.completed ? 'bg-primary border-primary' : 'border-white/10 group-hover:border-white/30'
                }`}>
                  {topic.completed && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className={`text-sm flex-1 truncate transition-colors ${
                  topic.completed ? 'text-white/20 line-through' : 'text-white/70'
                }`}>
                  {topic.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isAdding && (
            <motion.form 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleAddTopic}
            >
              <input
                autoFocus
                type="text"
                placeholder="Topic name..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary/50 text-white"
                value={newTopicName}
                onChange={(e) => setNewTopicName(e.target.value)}
                onBlur={() => !newTopicName && setIsAdding(false)}
              />
            </motion.form>
          )}

          {subject.topics.length === 0 && !isAdding && (
            <p className="text-[11px] text-white/20 text-center py-4 border border-dashed border-white/5 rounded-xl">No topics added yet</p>
          )}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-primary uppercase">Daily Tip</span>
          </div>
          <p className="text-[11px] text-white/60 leading-relaxed italic">
            Check off topics as you finish them to track your long-term mastery.
          </p>
        </div>
      </div>
    </div>
  );
};
