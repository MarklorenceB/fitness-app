"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Square } from "lucide-react";

type Mode = "walking" | "jogging" | "running";

interface SessionResult {
  mode: Mode;
  duration: number;
  steps: number;
  distance: number;
}

interface ActivitySessionProps {
  onComplete: (result: SessionResult) => void;
}

const modeConfig: Record<Mode, { label: string; stepsPerSec: number; color: string }> = {
  walking: { label: "Walking", stepsPerSec: 1.8, color: "#bcff5f" },
  jogging: { label: "Jogging", stepsPerSec: 2.8, color: "#679cff" },
  running: { label: "Running", stepsPerSec: 4.2, color: "#ffa84f" },
};

export default function ActivitySession({ onComplete }: ActivitySessionProps) {
  const [mode, setMode] = useState<Mode>("walking");
  const [status, setStatus] = useState<"idle" | "active" | "paused">("idle");
  const [elapsed, setElapsed] = useState(0);
  const [steps, setSteps] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    setElapsed((e) => e + 1);
    setSteps((s) => s + Math.round(modeConfig[mode].stepsPerSec + (Math.random() - 0.5)));
  }, [mode]);

  useEffect(() => {
    if (status === "active") {
      intervalRef.current = setInterval(tick, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [status, tick]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const distance = (steps * 0.762) / 1000;

  const handleStop = () => {
    setStatus("idle");
    if (steps > 0) {
      onComplete({ mode, duration: elapsed, steps, distance });
    }
    setElapsed(0);
    setSteps(0);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Mode Selector */}
      <div className="flex gap-3">
        {(Object.keys(modeConfig) as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => status === "idle" && setMode(m)}
            className={`flex-1 py-3 rounded-full text-sm font-bold tracking-wide transition-all active:scale-95 ${
              mode === m
                ? "kinetic-gradient text-on-primary"
                : "glass-card text-on-surface-variant"
            } ${status !== "idle" && mode !== m ? "opacity-30" : ""}`}
          >
            {modeConfig[m].label}
          </button>
        ))}
      </div>

      {/* Timer Display */}
      <motion.div
        className="text-center py-8"
        animate={{ scale: status === "active" ? [1, 1.02, 1] : 1 }}
        transition={{ duration: 2, repeat: status === "active" ? Infinity : 0 }}
      >
        <p className="text-7xl font-headline font-black tracking-tighter text-glow">
          {formatTime(elapsed)}
        </p>
        <p className="text-on-surface-variant text-sm mt-2 tracking-widest uppercase">
          {modeConfig[mode].label} Session
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card rounded-lg p-4 text-center">
          <p className="text-3xl font-headline font-black text-primary">
            {steps.toLocaleString()}
          </p>
          <p className="text-xs text-on-surface-variant tracking-wide mt-1">Steps</p>
        </div>
        <div className="glass-card rounded-lg p-4 text-center">
          <p className="text-3xl font-headline font-black text-secondary">
            {distance.toFixed(2)}
          </p>
          <p className="text-xs text-on-surface-variant tracking-wide mt-1">KM</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 pt-4">
        <AnimatePresence mode="wait">
          {status === "idle" ? (
            <motion.button
              key="start"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setStatus("active")}
              className="w-20 h-20 rounded-full kinetic-gradient flex items-center justify-center neon-shadow"
            >
              <Play size={32} className="text-on-primary ml-1" fill="currentColor" />
            </motion.button>
          ) : (
            <>
              <motion.button
                key="pause"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setStatus((s) => (s === "active" ? "paused" : "active"))
                }
                className="w-16 h-16 rounded-full glass-card flex items-center justify-center"
              >
                {status === "active" ? (
                  <Pause size={24} className="text-primary" />
                ) : (
                  <Play size={24} className="text-primary ml-0.5" fill="currentColor" />
                )}
              </motion.button>
              <motion.button
                key="stop"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleStop}
                className="w-16 h-16 rounded-full glass-card flex items-center justify-center"
              >
                <Square size={20} className="text-error" fill="currentColor" />
              </motion.button>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
