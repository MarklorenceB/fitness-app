"use client";
import { motion } from "framer-motion";

interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

const badges: Badge[] = [
  { id: "first-step", title: "First Step", description: "Log your first activity", icon: "👟", unlocked: true },
  { id: "5k-day", title: "5K Day", description: "Walk 5,000 steps in a day", icon: "🏃", unlocked: true },
  { id: "10k-club", title: "10K Club", description: "Hit 10,000 steps", icon: "🎯", unlocked: false },
  { id: "streak-3", title: "Hat Trick", description: "3-day streak", icon: "💪", unlocked: false },
  { id: "streak-7", title: "Week Warrior", description: "7-day streak", icon: "🔥", unlocked: false },
  { id: "streak-30", title: "Monthly Master", description: "30-day streak", icon: "🏆", unlocked: false },
  { id: "marathon", title: "Marathon", description: "Walk 42km total", icon: "🏅", unlocked: false },
  { id: "early-bird", title: "Early Bird", description: "Active before 7 AM", icon: "🌅", unlocked: false },
];

export function getBadges(steps: number, streak: number): Badge[] {
  return badges.map((b) => {
    let unlocked = false;
    switch (b.id) {
      case "first-step": unlocked = steps > 0; break;
      case "5k-day": unlocked = steps >= 5000; break;
      case "10k-club": unlocked = steps >= 10000; break;
      case "streak-3": unlocked = streak >= 3; break;
      case "streak-7": unlocked = streak >= 7; break;
      case "streak-30": unlocked = streak >= 30; break;
      default: unlocked = b.unlocked;
    }
    return { ...b, unlocked };
  });
}

export default function AchievementBadge({ badge }: { badge: Badge }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`glass-card rounded-lg p-4 flex flex-col items-center gap-2 text-center transition-all ${
        badge.unlocked ? "neon-glow" : "opacity-40 grayscale"
      }`}
    >
      <span className="text-3xl">{badge.icon}</span>
      <span className="text-xs font-bold text-on-surface tracking-wide">
        {badge.title}
      </span>
      <span className="text-[10px] text-on-surface-variant leading-tight">
        {badge.description}
      </span>
    </motion.div>
  );
}
