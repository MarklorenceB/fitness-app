"use client";
import { motion } from "framer-motion";
import BottomNav from "@/components/BottomNav";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function ActivityPage() {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0a0f13]/60 backdrop-blur-xl shadow-[0_0_40px_rgba(188,255,95,0.06)] flex items-center justify-between px-6 h-20">
        <div className="flex items-center gap-3 active:scale-95 duration-200">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgkdjG1O9ycvoHH1f-J6DHoeCq6HleXcvxI_FtjC3_DPR5kd7BpItK_GyrxFhSmXSlKtb4tCoafz6aaYyhfFbpOPefn11ff33se5z8K-uxb-2v1zQKpJ48eHUSSkpPck13NQsGpV8vDOT4Wb8Zw1nbUDVxiNDGHpMGFoK6dBbe1jGop9v3UXLwCuE8tURaYBnTEOEsMQdx432LklhIT4ceusP5x9J_aoKza2rdmLDa70kF06hMdYSC8i3PMJhpgkHdMjVsThMX4PU"
              alt="User"
            />
          </div>
        </div>
        <h1 className="text-2xl font-['Epilogue'] font-black italic tracking-tighter text-[#bcff5f] uppercase">
          KINETIC
        </h1>
        <button className="text-[#bcff5f] hover:opacity-80 transition-opacity active:scale-95 duration-200">
          <span className="material-symbols-outlined text-2xl">bolt</span>
        </button>
      </header>

      <main className="pt-24 px-6 max-w-lg mx-auto pb-32">
        {/* Live Session Title */}
        <motion.div {...fadeIn} className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-label font-bold text-xs tracking-widest mb-2 uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Live Session
          </span>
          <h2 className="font-headline font-black text-4xl tracking-tighter uppercase leading-none">
            Morning Sprint
          </h2>
        </motion.div>

        {/* Timer & Stats Hero */}
        <motion.div
          {...fadeIn}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mb-8 p-8 rounded-lg bg-surface-container-low overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <span
              className="material-symbols-outlined text-8xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              fitness_center
            </span>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="font-headline font-black text-[5rem] text-primary tracking-tight leading-none mb-2">
              24:18
            </div>
            <div className="flex items-center gap-6 w-full mt-4 border-t border-outline-variant/10 pt-6">
              <div className="flex-1 text-center">
                <div className="font-headline font-extrabold text-2xl">3.42</div>
                <div className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">
                  Miles
                </div>
              </div>
              <div className="w-px h-8 bg-outline-variant/20"></div>
              <div className="flex-1 text-center">
                <div className="font-headline font-extrabold text-2xl">164</div>
                <div className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">
                  BPM
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map & Route View */}
        <motion.div
          {...fadeIn}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative h-64 w-full rounded-lg overflow-hidden mb-8 bg-surface-container shadow-2xl"
        >
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEyWfNBvn9ifMRiy_0eLEc8H03eZJi2bZ0OY920BESbUaoEPnnw_EHGHiBxeFXMeD23DdLS39AWSEk68NMOR92C211LQuLJk_6da2FfWzbAy0XJliphQS2fY-J3awSAV_Pe0ph_jrWTIUCgfdzaQquR-EwZfu9KUj9BuRSISms9B7RO_JP0aM2kP2HLJ6y_uCJJK5jjY_-CdZtdIIzQL6mWGeI8EdsMf3WcL2KSJcBz_QzGDMNCXEGidKxoWBhzvQEz5ZjlB0Z714"
            alt="Map"
          />
          <div className="absolute inset-0 map-gradient-overlay pointer-events-none"></div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div className="bg-surface-bright/80 backdrop-blur-md px-3 py-2 rounded-md">
              <div className="font-label text-[10px] text-primary tracking-widest uppercase mb-1">
                Current Pace
              </div>
              <div className="font-headline font-bold text-lg leading-none">
                7&apos;12&quot;{" "}
                <span className="text-xs font-medium text-on-surface-variant">/mi</span>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-surface-bright/90 backdrop-blur-md flex items-center justify-center text-on-surface active:scale-90 transition-transform">
              <span className="material-symbols-outlined">my_location</span>
            </button>
          </div>
        </motion.div>

        {/* Secondary Stats Grid */}
        <motion.div
          {...fadeIn}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 gap-4 mb-12"
        >
          <div className="bg-surface-container-low p-6 rounded-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-secondary text-xl">
                directions_walk
              </span>
              <span className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">
                Steps
              </span>
            </div>
            <div className="font-headline font-extrabold text-2xl">4,128</div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-tertiary text-xl">
                local_fire_department
              </span>
              <span className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase">
                Calories
              </span>
            </div>
            <div className="font-headline font-extrabold text-2xl">342</div>
          </div>
        </motion.div>

        {/* Primary Controls */}
        <motion.div
          {...fadeIn}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-8 mb-8"
        >
          <button className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface border-2 border-outline-variant/10 active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-2xl">stop_circle</span>
          </button>
          <button className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary pulse-glow active:scale-95 transition-transform">
            <span
              className="material-symbols-outlined text-5xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              pause
            </span>
          </button>
          <button className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface border-2 border-outline-variant/10 active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-2xl">camera_alt</span>
          </button>
        </motion.div>
      </main>

      <BottomNav />
    </>
  );
}
