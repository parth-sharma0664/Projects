import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StudyContext = createContext();

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useLocalStorage('studyos_subjects', []);
  const [tasks, setTasks] = useLocalStorage('studyos_tasks', []);
  const [streak, setStreak] = useLocalStorage('studyos_streak', 0);
  const [lastStreakDate, setLastStreakDate] = useLocalStorage('studyos_last_streak_date', null);
  const [focusSessions, setFocusSessions] = useLocalStorage('studyos_focus', []);
  const [dailyGoal, setDailyGoal] = useLocalStorage('studyos_daily_goal', 3);

  // Helper to get formatted date string (YYYY-MM-DD)
  const getTodayStr = () => new Date().toISOString().split('T')[0];

  // Calculate subject progress
  const getSubjectProgress = (subjectId) => {
    const subject = subjects.find(s => s.id === subjectId);
    if (!subject || subject.topics.length === 0) return 0;
    const completedTopics = subject.topics.filter(t => t.completed).length;
    return Math.round((completedTopics / subject.topics.length) * 100);
  };

  // Streak calculation logic
  useEffect(() => {
    const today = getTodayStr();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Check if any task was completed today
    const completedToday = tasks.some(t => t.date === today && t.completed);
    
    if (completedToday) {
      if (lastStreakDate === yesterdayStr) {
        setStreak(prev => prev + 1);
        setLastStreakDate(today);
      } else if (!lastStreakDate || (lastStreakDate !== today && lastStreakDate < yesterdayStr)) {
        setStreak(1);
        setLastStreakDate(today);
      }
    } else {
      // If today is not completed, we check if yesterday was completed.
      // If yesterday was NOT completed and lastStreakDate was before yesterday, reset streak.
      if (lastStreakDate && lastStreakDate < yesterdayStr) {
        setStreak(0);
        setLastStreakDate(null);
      }
    }
    // Auto-reschedule incomplete tasks from past dates to today
    let needsReschedule = false;
    const rescheduledTasks = tasks.map(t => {
      if (!t.completed && t.date < today) {
        needsReschedule = true;
        return { ...t, date: today };
      }
      return t;
    });

    if (needsReschedule) {
      setTasks(rescheduledTasks);
    }
  }, [tasks, lastStreakDate, setStreak, setLastStreakDate, setTasks]);

  const addSubject = (name) => {
    const newSubject = {
      id: Date.now().toString(),
      name,
      topics: []
    };
    setSubjects([...subjects, newSubject]);
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
    setTasks(tasks.filter(t => t.subjectId !== id));
  };

  const addTopic = (subjectId, name) => {
    setSubjects(subjects.map(s => {
      if (s.id === subjectId) {
        return {
          ...s,
          topics: [...s.topics, { id: Date.now().toString(), name, completed: false }]
        };
      }
      return s;
    }));
  };

  const toggleTopicCompletion = (subjectId, topicId) => {
    setSubjects(subjects.map(s => {
      if (s.id === subjectId) {
        return {
          ...s,
          topics: s.topics.map(t => t.id === topicId ? { ...t, completed: !t.completed } : t)
        };
      }
      return s;
    }));
  };

  const addTask = (title, subjectId, priority = 'Medium', date = getTodayStr()) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      subjectId,
      priority,
      completed: false,
      date
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const removeTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const resetAllProgress = () => {
    if (window.confirm("Are you sure you want to reset all progress? This will clear all subjects and tasks.")) {
      setSubjects([]);
      setTasks([]);
      setFocusSessions([]);
      setStreak(0);
      setLastStreakDate(null);
    }
  };

  const addFocusSession = (minutes) => {
    setFocusSessions([...focusSessions, {
      id: Date.now().toString(),
      minutes,
      date: getTodayStr()
    }]);
  };

  const value = {
    subjects,
    tasks,
    streak,
    focusSessions,
    dailyGoal,
    setDailyGoal,
    addSubject,
    removeSubject,
    addTopic,
    toggleTopicCompletion,
    addTask,
    toggleTaskCompletion,
    removeTask,
    getSubjectProgress,
    resetAllProgress,
    addFocusSession,
    today: getTodayStr()
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error("useStudy must be used within a StudyProvider");
  return context;
};
