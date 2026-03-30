import { useState, useCallback } from 'react';

interface StepData {
  steps: number;
  goal: number;
  history: { date: string; steps: number }[];
}

const DEFAULT_GOAL = 10000;

export function useStepTracker() {
  const [steps, setSteps] = useState(0);
  const [goal, setGoalState] = useState(DEFAULT_GOAL);
  const [history, setHistory] = useState<{ date: string; steps: number }[]>([]);

  const addSteps = useCallback(
    (count: number) => {
      setSteps((prev) => prev + count);
    },
    []
  );

  const setGoal = useCallback((newGoal: number) => {
    setGoalState(newGoal);
  }, []);

  const resetToday = useCallback(() => {
    setSteps(0);
  }, []);

  const progress = goal > 0 ? Math.min((steps / goal) * 100, 100) : 0;

  const weekHistory = (() => {
    const days: { date: string; steps: number; day: string }[] = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const entry = history.find((h) => h.date === dateStr);
      days.push({
        date: dateStr,
        steps: entry?.steps ?? 0,
        day: dayNames[d.getDay()],
      });
    }
    return days;
  })();

  const streak = (() => {
    let count = 0;
    for (let i = 0; i < 365; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const entry = history.find((h) => h.date === dateStr);
      if (entry && entry.steps >= goal * 0.5) {
        count++;
      } else if (i > 0) {
        break;
      }
    }
    return count;
  })();

  return {
    steps,
    goal,
    progress,
    history: weekHistory,
    streak,
    addSteps,
    setGoal,
    resetToday,
  };
}
