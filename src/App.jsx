import React, { useState } from 'react';
import { StudyProvider } from './context/StudyContext';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { TodayTasks } from './components/TodayTasks';
import { SubjectProgress } from './components/SubjectProgress';
import { PomodoroTimer } from './components/PomodoroTimer';
import { WeeklyAnalytics } from './components/WeeklyAnalytics';
import { CalendarView } from './components/CalendarView';
import { AnalyticsView } from './components/AnalyticsView';
import { FocusMode } from './components/FocusMode';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSubject, setActiveSubject] = useState(null); // Used primarily in dashboard

  return (
    <StudyProvider>
      <div className="flex h-screen bg-background overflow-hidden p-6 md:p-8 gap-8 relative z-0">
        
        {/* Ambient Background Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] -z-10 pointer-events-none transition-all duration-1000" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] -z-10 pointer-events-none transition-all duration-1000" />

        {activeTab !== 'focus' && (
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
        
        <main className="flex-1 flex flex-col h-full overflow-hidden">
          {activeTab !== 'focus' && <TopBar />}
          
          <div className="flex-1 flex gap-8 overflow-hidden relative">
            <AnimatePresence mode="wait">
              
              {activeTab === 'dashboard' && (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="flex-1 flex gap-8 overflow-hidden w-full h-full"
                >
                  <TodayTasks />
                  <aside className="w-80 flex flex-col hidden xl:flex overflow-y-auto no-scrollbar pb-6 space-y-6">
                    <WeeklyAnalytics />
                    <PomodoroTimer />
                    <SubjectProgress subjectId={activeSubject} />
                  </aside>
                </motion.div>
              )}

              {activeTab === 'calendar' && (
                <motion.div 
                  key="calendar"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="w-full h-full"
                >
                  <CalendarView />
                </motion.div>
              )}

              {activeTab === 'analytics' && (
                <motion.div 
                  key="analytics"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="w-full h-full"
                >
                  <AnalyticsView />
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </main>

        <AnimatePresence>
          {activeTab === 'focus' && (
            <FocusMode exitFocusMode={() => setActiveTab('dashboard')} />
          )}
        </AnimatePresence>

      </div>
    </StudyProvider>
  );
}

export default App;
