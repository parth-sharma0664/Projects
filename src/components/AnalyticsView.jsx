import React, { useMemo } from 'react';
import { useStudy } from '../context/StudyContext';
import { Trophy, Target, Activity, Flame, Shield, Award, Medal, Book } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { motion } from 'framer-motion';

export const AnalyticsView = () => {
  const { tasks, streak, dailyGoal, setDailyGoal, subjects } = useStudy();

  // Heatmap generation
  const heatmapData = useMemo(() => {
    const data = [];
    const today = new Date();
    for (let i = 89; i >= 0; i--) { // Last 90 days
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const count = tasks.filter(t => t.date === dateStr && t.completed).length;
      data.push({ date: dateStr, count });
    }
    return data;
  }, [tasks]);

  // Subject distribution
  const pieData = useMemo(() => {
    const data = [];
    subjects.forEach(subject => {
      const subjectTasks = tasks.filter(t => t.subjectId === subject.id && t.completed).length;
      if (subjectTasks > 0) {
        data.push({ name: subject.name, value: subjectTasks });
      }
    });
    return data;
  }, [tasks, subjects]);

  const COLORS = ['#6366F1', '#A855F7', '#EC4899', '#3B82F6', '#10B981'];

  const totalCompleted = tasks.filter(t => t.completed).length;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar space-y-6 pb-20 pr-2">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-3xl font-bold text-white">Analytics Hub</h2>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-center items-center relative overflow-hidden group">
          <Target className="w-10 h-10 text-primary mb-3 opacity-20 absolute top-4 right-4" />
          <p className="text-sm font-bold text-white/50 uppercase tracking-widest mb-1 shadow-sm">Daily Goal</p>
          <div className="flex items-end gap-2">
            <input 
              type="number" 
              min="1" max="20"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="w-16 bg-transparent text-4xl font-black text-center text-white border-b-2 border-primary/50 focus:outline-none focus:border-primary px-1"
            />
            <span className="text-lg text-white/50 mb-1">tasks</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-center items-center relative overflow-hidden">
          <Activity className="w-10 h-10 text-green-400 mb-3 opacity-20 absolute top-4 right-4" />
          <p className="text-sm font-bold text-white/50 uppercase tracking-widest mb-1">Total Completed</p>
          <div className="text-4xl font-black text-white">{totalCompleted}</div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-center items-center relative overflow-hidden">
          <Flame className="w-10 h-10 text-orange-400 mb-3 opacity-20 absolute top-4 right-4" />
          <p className="text-sm font-bold text-white/50 uppercase tracking-widest mb-1">Current Streak</p>
          <div className="text-4xl font-black text-orange-400">{streak} <span className="text-lg text-orange-400/50">Days</span></div>
        </div>
      </div>

      {/* Grid for Heatmap and Achievements */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Heatmap */}
        <div className="xl:col-span-2 glass-card p-6 min-h-[300px] flex flex-col shrink-0">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" /> Activity Heatmap (90 Days)
          </h3>
          <div className="flex-1 flex items-center justify-center">
            <div className="grid grid-rows-7 grid-flow-col gap-1.5 h-[160px]">
              {heatmapData.map((day, i) => {
                let intensityClass = 'bg-white/5';
                if (day.count > 0 && day.count < 3) intensityClass = 'bg-primary/40';
                else if (day.count >= 3 && day.count <= 5) intensityClass = 'bg-primary/70';
                else if (day.count > 5) intensityClass = 'bg-primary';

                return (
                  <div 
                    key={i} 
                    title={`${day.date}: ${day.count} tasks`}
                    className={`w-3.5 h-3.5 rounded-sm ${intensityClass} hover:ring-2 ring-white/50 cursor-help transition-all`}
                  />
                )
              })}
            </div>
          </div>
        </div>

        {/* Badges / Achievements */}
        <div className="glass-card p-6 min-h-[300px] flex flex-col shrink-0">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" /> Trophies
          </h3>
          <div className="space-y-4">
            <Badge icon={Shield} title="Started" active={totalCompleted > 0} desc="Complete 1 task" color="text-gray-400" />
            <Badge icon={Medal} title="Consistent" active={streak >= 3} desc="3 day streak" color="text-amber-600" />
            <Badge icon={Flame} title="Unstoppable" active={streak >= 7} desc="7 day streak" color="text-orange-500" />
            <Badge icon={Award} title="Mastery" active={totalCompleted >= 50} desc="50 total tasks" color="text-indigo-400" />
          </div>
        </div>
      </div>

      {/* Pie Chart Subject Breakdowns */}
      <div className="glass-card p-6 min-h-[400px] flex flex-col shrink-0 mb-10">
         <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Book className="w-5 h-5 text-secondary" /> Subject Distribution (Completed)
         </h3>
         <div className="flex-1 w-full min-h-[300px]">
            {pieData.length === 0 ? (
              <p className="text-white/30 text-center flex items-center justify-center h-full">No completed tasks yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip contentStyle={{ backgroundColor: '#111', border: 'none', borderRadius: '12px' }} />
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            )}
         </div>
      </div>

    </div>
  );
};

const Badge = ({ icon: Icon, title, desc, active, color }) => (
  <div className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${active ? 'bg-white/10 border-white/20' : 'bg-black/20 border-white/5 opacity-40 grayscale'}`}>
    <div className={`p-3 rounded-full ${active ? 'bg-white/10' : 'bg-white/5'}`}>
      <Icon className={`w-6 h-6 ${active ? color : 'text-white'}`} />
    </div>
    <div>
      <p className="font-bold text-white">{title}</p>
      <p className="text-xs text-white/50">{desc}</p>
    </div>
  </div>
);
