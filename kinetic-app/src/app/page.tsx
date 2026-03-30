"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="bg-[#0a0f13]/60 backdrop-blur-xl fixed top-0 w-full z-50 shadow-[0_0_40px_rgba(188,255,95,0.06)]">
        <div className="flex items-center justify-between px-6 h-20 w-full">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              alt="User profile photo"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA5AWlWGsaDOKX_JOHjkf3hq0hEzfieW0nFUePsU57Lq3QbxszmCUp7Euon4YNOq2_xYaphC8S6HoQyY_UiDIxPN0R150vPqsZCiogP3Z1Rk-G0dPfkDa20w_sioWCDTtWaWQ6w_JhjZPyrze6PKhNs2nu-csl1NdZCfUF7L1KLwu66Owb8xYT1Ad9rz31RgEAYNKX5ld-6yoeBnkAVyYZ69bXgr3GzrGPwrE6pKDM9WPV1INrZ7YvcII4VI_FIxhQHMcgqpQSJl0"
            />
          </div>
          <h1 className="font-['Epilogue'] font-black tracking-tighter uppercase text-2xl italic text-[#bcff5f]">
            KINETIC
          </h1>
          <button className="text-[#bcff5f] hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined text-3xl">bolt</span>
          </button>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 space-y-8">
        {/* Hero Editorial Section */}
        <motion.section
          {...fadeIn}
          transition={{ duration: 0.6 }}
          className="relative min-h-[400px] flex flex-col justify-end overflow-hidden rounded-lg"
        >
          <div className="absolute inset-0 z-0">
            <img
              alt="Training Hero"
              className="w-full h-full object-cover opacity-60"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1y1ulr3KkEqbtbdDkuYXJYHsdSLsLJA4X0OLRfC5PtaxyZv8TxdvsBqbd5q7kTAKt_jU6dxdKuQjwFB4hRHXHZ00tJTalcFxeRDgD_HRWG3mAybTLHBP_2ncit0KrVH5QhBKmS6l1n0wXzO1wHaVI41PjRDdRMaSkD7Gj6D0wbzJ7oZ5x9EPkjoJMctTzpqUwTeCTP1ypeDOb5v0iceVIYtljUM5a8P7km_twAuwEeuywwzTD4AYB6WnMPASJgwoXbqLldyQLh-Q"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          </div>
          <div className="relative z-10 space-y-4">
            <span className="bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-black tracking-[0.2em] uppercase w-fit">
              Performance Elite
            </span>
            <h2 className="font-headline text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-glow uppercase italic">
              Beyond
              <br />
              <span className="text-primary">Velocity</span>
            </h2>
            <p className="text-on-surface-variant max-w-[280px] leading-tight text-sm">
              Engineered for those who treat data as fuel and movement as a masterpiece.
            </p>
          </div>
        </motion.section>

        {/* Bento Stats Grid */}
        <motion.section
          {...fadeIn}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {/* Large Stat Card */}
          <div className="col-span-2 glass-card rounded-lg p-6 flex flex-col justify-between h-48 border-l-4 border-primary">
            <div className="flex justify-between items-start">
              <span className="font-label text-xs font-bold tracking-[0.15em] text-on-surface-variant uppercase">
                Weekly Volume
              </span>
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                trending_up
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-6xl font-black tracking-tighter text-primary">
                42.8
              </span>
              <span className="font-label text-sm font-bold text-on-surface-variant uppercase">
                Miles
              </span>
            </div>
            <div className="w-full bg-surface-variant/20 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[78%] rounded-full shadow-[0_0_10px_rgba(188,255,95,0.4)]"></div>
            </div>
          </div>
          {/* Heart Rate Card */}
          <div className="glass-card rounded-lg p-5 aspect-square flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-error text-xl animate-pulse"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                favorite
              </span>
              <span className="font-label text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">
                Pulse
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-4xl font-black tracking-tighter">142</span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">
                BPM resting
              </span>
            </div>
          </div>
          {/* Intensity Card */}
          <div className="glass-card rounded-lg p-5 aspect-square flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl">speed</span>
              <span className="font-label text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">
                Flow
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-4xl font-black tracking-tighter text-secondary">
                8.2
              </span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">
                Index Score
              </span>
            </div>
          </div>
        </motion.section>

        {/* Dynamic Action Card */}
        <motion.section
          {...fadeIn}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-primary-container rounded-lg p-8 relative overflow-hidden group"
        >
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-colors"></div>
          <div className="relative z-10 flex flex-col gap-6">
            <div className="space-y-2">
              <h3 className="font-headline text-3xl font-black tracking-tight leading-none uppercase text-on-primary-container">
                Start Your
                <br />
                Session
              </h3>
              <p className="text-on-primary-container/70 text-sm max-w-[200px]">
                Synchronize your biometric data with our kinetic engine.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="bg-on-primary-container text-primary rounded-full py-4 px-8 font-black uppercase tracking-widest flex items-center justify-between group active:scale-95 transition-all"
            >
              <span>GET STARTED</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
        </motion.section>

        {/* Insights Carousel Preview */}
        <motion.section
          {...fadeIn}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="space-y-4"
        >
          <div className="flex justify-between items-end">
            <h4 className="font-headline text-xl font-black uppercase tracking-tighter italic">
              Daily Pulse
            </h4>
            <span className="text-primary text-xs font-bold uppercase tracking-widest">
              View All
            </span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            <div className="min-w-[200px] glass-card rounded-md p-4 space-y-3">
              <div className="h-24 w-full rounded-md overflow-hidden bg-surface-variant">
                <img
                  alt="Recovery"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtAmamNcPvSaARLh954ci_5sICutvyem2NIu-hmROeZgS64JIEVZurcFrmFFs9pjMrDzLH63insYgZXAdLArqubPTxuZciJP-mZmeunEaWxA5p-qhsNE2XNjnONq7MZ1RCYsXPfvrAC_LjdJNAh8WbbmRvoj55P7ymsleqHa5mFSdrv2_0Vd-8KhMx7alSYxUOzgEidcij15j50EDf-KBzNZtzOQ376D1p_9SaY7NLTXJcPSTOAHucP6XtkrS4jlIKPhwb82aM5fM"
                />
              </div>
              <p className="font-bold text-xs uppercase tracking-tight">
                Recovery Protocol: Zone 2
              </p>
            </div>
            <div className="min-w-[200px] glass-card rounded-md p-4 space-y-3">
              <div className="h-24 w-full rounded-md overflow-hidden bg-surface-variant">
                <img
                  alt="Gear"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNQy8exoB3Rz_4JlkTVJJNpAg0c2fC6gIGn1isD1rZ8es_9OjFhXVQW1Y-ktdGyKErZYDNy1PJtlC70VOO9hZfoBIg9or1-BUCyS0HUw96rcLnXT8pGidOOcD-R6Mi2QbKAHJtb8PPC4oLhkEVhLo9qj56HSPDn6T_qZtY0EBZcIiO5kBYsdLB_pDkqGnw0jgi0iijZO3j3i5pQVZf9i8l4A6V1DKHCEr2tWQSTiJdOeAd6X1Syvt0qJskRcjAc-5NQTnovnLfHUo"
                />
              </div>
              <p className="font-bold text-xs uppercase tracking-tight">
                The Kinetic Gear Shift
              </p>
            </div>
          </div>
        </motion.section>
      </main>

      <BottomNav />
    </div>
  );
}
