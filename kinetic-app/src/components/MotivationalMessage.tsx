"use client";
import { motion, AnimatePresence } from "framer-motion";
import { getMotivationalMessage } from "@/lib/utils";

export default function MotivationalMessage({ progress }: { progress: number }) {
  const message = getMotivationalMessage(progress);

  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={message}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="text-sm text-on-surface-variant font-medium tracking-wide"
      >
        {message}
      </motion.p>
    </AnimatePresence>
  );
}
