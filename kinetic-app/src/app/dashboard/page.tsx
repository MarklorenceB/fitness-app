"use client";
import { motion } from "framer-motion";
import BottomNav from "@/components/BottomNav";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function DashboardPage() {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0a0f13]/60 backdrop-blur-xl shadow-[0_0_40px_rgba(188,255,95,0.06)]">
        <div className="flex items-center justify-between px-6 h-20 w-full">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              alt="User Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCMbVhA2Hj7P8HKWhytnTjX1mm4-7nMGEl9Qy3Rixhlb1FZzvHT3AGNKCxMOnAxirg86byc_YkT46V_gAcq-NDgjAadC2Mo2WBnLtoCWW3P_GTSk1pIrJpxG1mHx6grQAiJ87tGjlLj9fQu5qG0jBDYnUE4n0wsH-DxUx3QbOu1CWEyVjwv7RCLbrJ7byLkLn7lV_zzRALKQsN8mjPB5auPy1Wx4t9DIn6P_oWp8qE_dxtS8ssGtVbO93cUCNBgvL4tb7ARZDQa4k"
            />
          </div>
          <h1 className="text-2xl font-['Epilogue'] font-black italic tracking-tighter text-[#bcff5f] uppercase">
            KINETIC
          </h1>
          <button className="text-[#bcff5f] hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined">bolt</span>
          </button>
        </div>
      </header>

      <main className="pt-24 px-6 space-y-8">
        {/* Hero: Kinetic Progress Circle */}
        <motion.section
          {...fadeIn}
          className="relative flex flex-col items-center justify-center py-8"
        >
          <div className="relative w-72 h-72">
            <svg className="w-full h-full kinetic-ring" viewBox="0 0 100 100">
              <circle
                className="text-surface-variant opacity-20"
                cx="50"
                cy="50"
                fill="transparent"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                fill="transparent"
                r="45"
                stroke="url(#primaryGradient)"
                strokeDasharray="283"
                strokeDashoffset="70"
                strokeLinecap="round"
                strokeWidth="8"
              />
              <defs>
                <linearGradient id="primaryGradient" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#679cff" />
                  <stop offset="100%" stopColor="#bcff5f" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-headline text-6xl font-black tracking-tighter text-primary text-glow-primary">
                12,482
              </span>
              <span className="font-label text-xs tracking-[0.2em] text-on-surface-variant uppercase mt-1">
                Daily Steps
              </span>
            </div>
          </div>

          {/* Secondary Stats Row */}
          <div className="grid grid-cols-2 gap-4 w-full mt-10">
            <div className="glass-card p-6 rounded-lg flex flex-col items-start">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-secondary text-sm">
                  local_fire_department
                </span>
                <span className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">
                  Calories
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-headline text-3xl font-bold">842</span>
                <span className="font-label text-xs text-on-surface-variant">kcal</span>
              </div>
            </div>
            <div className="glass-card p-6 rounded-lg flex flex-col items-start">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-tertiary text-sm">distance</span>
                <span className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">
                  Distance
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-headline text-3xl font-bold">8.4</span>
                <span className="font-label text-xs text-on-surface-variant">mi</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Bento Activity Section */}
        <motion.section
          {...fadeIn}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-4"
        >
          <div className="flex items-end justify-between px-2">
            <h2 className="font-headline text-xl font-extrabold tracking-tight uppercase">
              Recent Pulse
            </h2>
            <span className="font-label text-[10px] text-primary tracking-widest uppercase">
              View All
            </span>
          </div>
          <div className="grid grid-cols-6 gap-4">
            {/* Large Activity Card */}
            <div className="col-span-6 glass-card rounded-lg overflow-hidden relative group h-48">
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-80" />
              <img
                alt="Workout"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX9VI-hhdtEw9r0oAUey0_tt2vbxR8xuZ0s6ztVbJMCNN0Rg-qJhe44pVeOxnhO8CcpSQKzRIz1rrrF1rxHAKP1aiNDQEpYd0xystfVkkw6QzAi62Gz-f-KG9N5q7FEtVAuO_kO8KBzuSIhIl32XuCk7WAaPiIaqwKd7p23ypiuX0ncEsGnn3_TWSZV58qbNZw_NlrMs4v0J7329bitQvtCyVnBDXXCIUyC2TR-yUydkRb8fJd0C1LTwv3y8oW7v7bUHsSN562J6Y"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-primary text-on-primary text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                    High Intensity
                  </span>
                  <span className="text-on-surface/60 text-[10px] uppercase font-bold">
                    42 mins ago
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-black tracking-tighter uppercase">
                  Power Interval
                </h3>
                <p className="font-label text-xs text-on-surface-variant">
                  Average Heart Rate: 164 BPM
                </p>
              </div>
            </div>
            {/* Heart Rate Mini Card */}
            <div className="col-span-3 glass-card rounded-lg p-5 flex flex-col justify-between h-40">
              <div className="flex justify-between items-start">
                <span
                  className="material-symbols-outlined text-error"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
                <div className="w-8 h-8 rounded-full bg-error/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-error text-xs">trending_up</span>
                </div>
              </div>
              <div>
                <span className="block font-headline text-4xl font-bold leading-none">72</span>
                <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">
                  Resting BPM
                </span>
              </div>
            </div>
            {/* Recovery Mini Card */}
            <div className="col-span-3 glass-card rounded-lg p-5 flex flex-col justify-between h-40">
              <div className="flex justify-between items-start">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  bedtime
                </span>
                <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#679cff]" />
              </div>
              <div>
                <span className="block font-headline text-4xl font-bold leading-none">94%</span>
                <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">
                  Recovery
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Weekly Progress Small Chart */}
        <motion.section
          {...fadeIn}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-lg p-6 mb-8"
        >
          <div className="flex justify-between items-center mb-6">
            <span className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">
              Weekly Intensity
            </span>
            <span className="font-headline font-bold text-sm">+12% vs LW</span>
          </div>
          <div className="flex items-end justify-between h-24 gap-2">
            <div className="w-full bg-surface-variant/20 rounded-full h-12 relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-secondary h-[40%]" />
            </div>
            <div className="w-full bg-surface-variant/20 rounded-full h-16 relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-secondary h-[60%]" />
            </div>
            <div className="w-full bg-surface-variant/20 rounded-full h-20 relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-secondary h-[85%]" />
            </div>
            <div className="w-full bg-surface-variant/20 rounded-full h-14 relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-secondary h-[50%]" />
            </div>
            <div className="w-full bg-surface-variant/20 rounded-full h-24 relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-primary h-full" />
            </div>
            <div className="w-full bg-surface-variant/20 rounded-full h-10 relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-secondary h-[30%]" />
            </div>
            <div className="w-full bg-surface-variant/20 rounded-full h-8 relative overflow-hidden opacity-50" />
          </div>
          <div className="flex justify-between mt-3 px-1">
            <span className="font-label text-[8px] text-on-surface-variant">M</span>
            <span className="font-label text-[8px] text-on-surface-variant">T</span>
            <span className="font-label text-[8px] text-on-surface-variant">W</span>
            <span className="font-label text-[8px] text-on-surface-variant">T</span>
            <span className="font-label text-[8px] text-primary font-bold">F</span>
            <span className="font-label text-[8px] text-on-surface-variant">S</span>
            <span className="font-label text-[8px] text-on-surface-variant">S</span>
          </div>
        </motion.section>
      </main>

      <BottomNav />
    </>
  );
}
