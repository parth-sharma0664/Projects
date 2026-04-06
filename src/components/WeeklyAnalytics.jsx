import React from 'react';
import { useStudy } from '../context/StudyContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Activity } from 'lucide-react';

export const WeeklyAnalytics = () => {
  const { tasks, focusSessions } = useStudy();

  // Generate data for the last 7 days
  const getLast7DaysData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

      const dayTasks = tasks.filter(t => t.date === dateStr && t.completed).length;
      
      data.push({
        name: dayName,
        tasks: dayTasks,
        fullDate: dateStr
      });
    }
    return data;
  };

  const data = getLast7DaysData();
  const totalTasksThisWeek = data.reduce((acc, curr) => acc + curr.tasks, 0);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-white/20">
          <p className="text-white font-bold text-sm mb-1">{label}</p>
          <p className="text-primary text-xs flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
            {payload[0].value} tasks completed
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card shrink-0 p-6 flex flex-col mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">7-Day Activity</h3>
        </div>
        <div className="flex items-center gap-2 bg-indigo-500/10 px-3 py-1 rounded-full text-indigo-400">
          <TrendingUp className="w-4 h-4" />
          <span className="text-xs font-bold">{totalTasksThisWeek} Total</span>
        </div>
      </div>

      <div className="h-40 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 10 }}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
            <Bar 
              dataKey="tasks" 
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#6366F1' : 'rgba(99, 102, 241, 0.4)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
