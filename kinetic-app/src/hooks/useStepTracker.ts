"use client";
import { useState, useEffect, useCallback } from "react";

interface StepData {
  steps: number;
  goal: number;
  history: { date: string; steps: number }[];
}

const STORAGE_KEY = "kinetic_step_data";
const DEFAULT_GOAL = 10000;

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function loadData(): StepData {
  if (typeof window === "undefined") {
    return { steps: 0, goal: DEFAULT_GOAL, history: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw) as StepData;
      const today = getToday();
      const todayEntry = data.history.find((h) => h.date === today);
      return {
        steps: todayEntry?.steps ?? 0,
        goal: data.goal || DEFAULT_GOAL,
        history: data.history || [],
      };
    }
  } catch {}
  return { steps: 0, goal: DEFAULT_GOAL, history: [] };
}

function saveData(data: StepData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useStepTracker() {
  const [steps, setSteps] = useState(0);
  const [goal, setGoalState] = useState(DEFAULT_GOAL);
  const [history, setHistory] = useState<{ date: string; steps: number }[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const data = loadData();
    setSteps(data.steps);
    setGoalState(data.goal);
    setHistory(data.history);
    setLoaded(true);
  }, []);

  const persist = useCallback(
    (s: number, g: number, h: { date: string; steps: number }[]) => {
      const today = getToday();
      const updated = h.filter((e) => e.date !== today);
      updated.push({ date: today, steps: s });
      setHistory(updated);
      saveData({ steps: s, goal: g, history: updated });
    },
    []
  );

  const addSteps = useCallback(
    (count: number) => {
      setSteps((prev) => {
        const next = prev + count;
        persist(next, goal, history);
        return next;
      });
    },
    [goal, history, persist]
  );

  const setGoal = useCallback(
    (newGoal: number) => {
      setGoalState(newGoal);
      persist(steps, newGoal, history);
    },
    [steps, history, persist]
  );

  const resetToday = useCallback(() => {
    setSteps(0);
    persist(0, goal, history);
  }, [goal, history, persist]);

  const progress = goal > 0 ? Math.min((steps / goal) * 100, 100) : 0;

  const weekHistory = (() => {
    const days: { date: string; steps: number; day: string }[] = [];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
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
      const dateStr = d.toISOString().split("T")[0];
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
    loaded,
    addSteps,
    setGoal,
    resetToday,
  };
}
