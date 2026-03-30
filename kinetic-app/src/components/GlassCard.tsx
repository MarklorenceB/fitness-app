"use client";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
  delay?: number;
}

export default function GlassCard({
  children,
  className = "",
  accent = false,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`glass-card rounded-lg p-6 neon-glow ${
        accent ? "border-l-4 border-primary" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
