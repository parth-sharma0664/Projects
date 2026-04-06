import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { motion } from 'framer-motion';

export const PomodoroTimer = () => {
  const { addFocusSession } = useStudy();
  
  // Settings
  const FOCUS_TIME = 25 * 60;
  
  const [mode, setMode] = useState('pomodoro'); // 'pomodoro' | 'stopwatch'
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [elapsed, setElapsed] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        if (mode === 'pomodoro') {
          if (timeLeft > 0) {
            setTimeLeft(timeLeft - 1);
          } else {
            // Pomodoro finished
            setIsActive(false);
            addFocusSession(25);
            setSessionCount(s => s + 1);
            try {
              new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3').play();
            } catch(e) {}
            if (window.confirm("Focus session completed! 25 minutes added to analytics. Take a 5 minute break?")) {
              setTimeLeft(5 * 60);
              setIsActive(true);
            } else {
              setTimeLeft(FOCUS_TIME);
            }
          }
        } else {
          // Stopwatch mode
          setElapsed(e => e + 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, addFocusSession]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'pomodoro') {
      setTimeLeft(FOCUS_TIME);
    } else {
      if (elapsed > 60) {
        // Automatically save stopwatch session if it was longer than 1 minute
        addFocusSession(Math.round(elapsed / 60));
      }
      setElapsed(0);
    }
  };

  const switchMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    if (newMode === 'pomodoro') setTimeLeft(FOCUS_TIME);
    if (newMode === 'stopwatch') {
      if (elapsed > 60) addFocusSession(Math.round(elapsed / 60));
      setElapsed(0);
    }
  };

  const displaySeconds = mode === 'pomodoro' ? timeLeft : elapsed;
  const minutes = Math.floor(displaySeconds / 60);
  const seconds = displaySeconds % 60;
  const hours = Math.floor(minutes / 60);
  
  const formattedMinutes = mode === 'stopwatch' && hours > 0 ? minutes % 60 : minutes;

  const progress = mode === 'pomodoro' ? ((FOCUS_TIME - timeLeft) / FOCUS_TIME) * 100 : 0;

  return (
    <div className="glass-card shrink-0 p-6 flex flex-col items-center justify-center relative overflow-hidden group">
      {/* Background progress indicator */}
      <div 
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-1000"
        style={{ width: `${isActive ? progress : 0}%` }}
      />
      
      <div className="flex items-center gap-3 mb-4 text-white/50 w-full justify-between">
        <div className="flex bg-white/5 rounded-lg p-1">
          <button 
            onClick={() => switchMode('pomodoro')}
            className={`text-[10px] uppercase font-bold px-3 py-1 rounded-md transition-colors ${mode === 'pomodoro' ? 'bg-red-500/20 text-red-300' : 'text-white/40 hover:text-white'}`}
          >Pomodoro</button>
          <button 
            onClick={() => switchMode('stopwatch')}
            className={`text-[10px] uppercase font-bold px-3 py-1 rounded-md transition-colors ${mode === 'stopwatch' ? 'bg-blue-500/20 text-blue-300' : 'text-white/40 hover:text-white'}`}
          >Stopwatch</button>
        </div>
        <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded-md">{sessionCount} today</span>
      </div>

      <div className="text-4xl xl:text-5xl font-black tabular-nums tracking-tight mb-6 mt-6 flex items-center justify-center leading-none overflow-visible py-2">
        {mode === 'stopwatch' && hours > 0 && (
          <>{String(hours).padStart(2, '0')}<span className="animate-pulse opacity-50 px-1">:</span></>
        )}
        {String(formattedMinutes).padStart(2, '0')}<span className="animate-pulse opacity-50 px-1">:</span>{String(seconds).padStart(2, '0')}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTimer}
          className={`px-6 py-3 rounded-xl flex items-center gap-2 font-bold transition-all ${
            isActive 
              ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {isActive ? 'Pause' : 'Start Focus'}
        </button>
        <button 
          onClick={resetTimer}
          className="p-3 bg-white/5 text-white/50 hover:text-white hover:bg-white/10 rounded-xl transition-all"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
