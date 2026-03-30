"use client";
import { motion } from "framer-motion";
import BottomNav from "@/components/BottomNav";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function ProfilePage() {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0a0f13]/60 backdrop-blur-xl shadow-[0_0_40px_rgba(188,255,95,0.06)] flex items-center justify-between px-6 h-20 w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE_yhhFZu-eZNvOueEiDpyTwShUhWdxMOuZxR5RmX3GLV2-59lFK14hQfKlLK-6Ebavaa-YvnYEMeyoz7M_y627DpxDuQXeURiIbIWNlueJPV7LylRdm7ecgzx_JNm24EKaJVv_CIm5yNhyZH3vBUJvtxLYfystxls0YZGw_KEaE8C9HCXsOBRvzweIjHtifzhgsueGFnFXIVormdeCnrTpHV_0ZguRZoRVQYIabrJjDKHqT6-EsH6854XzteanpvPo_T1ZhTLxI8"
              alt="User"
            />
          </div>
          <span className="text-2xl font-['Epilogue'] font-black italic tracking-tighter text-[#bcff5f] uppercase">
            KINETIC
          </span>
        </div>
        <button className="text-[#bcff5f] hover:opacity-80 transition-opacity active:scale-95 duration-200">
          <span className="material-symbols-outlined text-3xl">bolt</span>
        </button>
      </header>

      <main className="pt-24 px-6 space-y-10 pb-32">
        {/* Hero Profile Section */}
        <motion.section {...fadeIn} className="relative">
          <div className="flex flex-col gap-2">
            <span className="font-headline font-black text-primary text-5xl tracking-tighter uppercase leading-none">
              ALEXA
              <br />
              REED
            </span>
            <span className="text-on-surface-variant font-medium tracking-widest text-xs uppercase">
              Elite Member &bull; Joined Mar 2023
            </span>
          </div>

          {/* Bento Stats */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="glass-card p-6 rounded-lg flex flex-col justify-between h-32 overflow-hidden relative">
              <span className="text-on-surface-variant text-[10px] font-bold tracking-[0.2em] uppercase">
                Age
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-headline font-black text-4xl text-on-surface">28</span>
                <span className="text-on-surface-variant text-xs font-bold">YRS</span>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <span
                  className="material-symbols-outlined text-8xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  calendar_today
                </span>
              </div>
            </div>
            <div className="glass-card p-6 rounded-lg flex flex-col justify-between h-32 overflow-hidden relative">
              <span className="text-on-surface-variant text-[10px] font-bold tracking-[0.2em] uppercase">
                Weight
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-headline font-black text-4xl text-on-surface">142</span>
                <span className="text-on-surface-variant text-xs font-bold">LBS</span>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <span
                  className="material-symbols-outlined text-8xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  monitor_weight
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Goals Section */}
        <motion.section {...fadeIn} transition={{ duration: 0.5, delay: 0.15 }} className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="font-headline font-black text-2xl tracking-tight uppercase">
              Activity Goals
            </h2>
            <span className="text-primary font-bold text-xs tracking-widest uppercase">
              Target Focus
            </span>
          </div>
          <div className="glass-card p-8 rounded-lg space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sm tracking-wide text-on-surface-variant uppercase">
                  Daily Step Goal
                </span>
                <span className="font-headline font-black text-3xl text-primary tracking-tighter">
                  12,500
                </span>
              </div>
              <input
                className="w-full accent-primary"
                max={30000}
                min={2000}
                type="range"
                defaultValue={12500}
              />
              <div className="flex justify-between text-[10px] font-bold text-outline uppercase tracking-widest">
                <span>2k Min</span>
                <span>30k Max</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-outline-variant/20">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                  Weekly Training
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-headline font-black text-xl">5</span>
                  <span className="text-xs text-outline font-bold uppercase">Days</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                  Active Burn
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-headline font-black text-xl">850</span>
                  <span className="text-xs text-outline font-bold uppercase">Kcal</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Account Settings */}
        <motion.section {...fadeIn} transition={{ duration: 0.5, delay: 0.3 }} className="space-y-4">
          <h2 className="font-headline font-black text-2xl tracking-tight uppercase px-2">
            Account
          </h2>
          <div className="flex flex-col gap-px overflow-hidden rounded-lg bg-outline-variant/10">
            <button className="flex items-center justify-between p-5 bg-surface-container-low hover:bg-surface-container transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <span className="font-bold text-sm tracking-wide uppercase">
                  Personal Information
                </span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                chevron_right
              </span>
            </button>
            <button className="flex items-center justify-between p-5 bg-surface-container-low hover:bg-surface-container transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">notifications</span>
                </div>
                <span className="font-bold text-sm tracking-wide uppercase">
                  Notification Settings
                </span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                chevron_right
              </span>
            </button>
            <button className="flex items-center justify-between p-5 bg-surface-container-low hover:bg-surface-container transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">shield</span>
                </div>
                <span className="font-bold text-sm tracking-wide uppercase">
                  Privacy &amp; Security
                </span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
                chevron_right
              </span>
            </button>
            <button className="flex items-center justify-between p-5 bg-surface-container-low hover:bg-surface-container transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-error/20 text-error">
                  <span className="material-symbols-outlined">logout</span>
                </div>
                <span className="font-bold text-sm tracking-wide uppercase text-error">
                  Logout
                </span>
              </div>
            </button>
          </div>
        </motion.section>

        {/* Subscription Card */}
        <motion.section {...fadeIn} transition={{ duration: 0.5, delay: 0.45 }} className="pb-8">
          <div className="relative overflow-hidden rounded-lg p-8 bg-gradient-to-br from-primary to-primary-container text-on-primary-container">
            <div className="relative z-10 space-y-4">
              <div className="space-y-1">
                <h3 className="font-headline font-black text-2xl leading-none uppercase">
                  KINETIC PRO
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                  Unlock advanced biometric insights
                </p>
              </div>
              <button className="bg-on-primary-container text-primary px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                Upgrade Now
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-20">
              <span
                className="material-symbols-outlined text-[12rem]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                rocket_launch
              </span>
            </div>
          </div>
        </motion.section>
      </main>

      <BottomNav />
    </>
  );
}
