"use client";
import { motion } from "framer-motion";
import BottomNav from "@/components/BottomNav";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function HistoryPage() {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0a0f13]/60 backdrop-blur-xl flex items-center justify-between px-6 h-20 shadow-[0_0_40px_rgba(188,255,95,0.06)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden outline outline-2 outline-primary/20">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAemZ-8bXyKy1ANfWitwBlEOy4CL9EkxONHQ8MgeMbgsHUEG2t7MnGGcgrtwYHRgCPmo8lkrV4ppd_O_QzHFKInBGuBHyRTnUyng3zrKedPR8TeoHxzOQbOSBGHFSHyxuvVBf03CSrk9-6IWw2eh5o-Hj1zN6GAOyv5EkjgQnulxBiBIlUofo7__SzeuCkprb03tgrzizYJrU3w9e1ye6lSUm4CPx-3nJhAmn6tqo6PQIdUDxXRYnXPALlAy0z4Em9KOJAU1YIT5AY"
              alt="User"
            />
          </div>
        </div>
        <h1 className="font-['Epilogue'] font-black tracking-tighter uppercase text-2xl italic text-[#bcff5f]">
          KINETIC
        </h1>
        <button className="text-[#bcff5f] active:scale-95 duration-200 hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined">bolt</span>
        </button>
      </header>

      <main className="pt-24 px-6 space-y-8 pb-32">
        {/* Hero Section: Pulse & Performance */}
        <motion.section {...fadeIn}>
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="font-label text-primary text-xs tracking-[0.2em] font-bold uppercase">
                Weekly Momentum
              </span>
              <h2 className="font-headline text-4xl font-black tracking-tighter mt-1">
                PULSE
              </h2>
            </div>
            <div className="text-right">
              <span className="text-3xl font-headline font-black text-secondary tracking-tighter">
                14.2
                <span className="text-sm font-bold text-on-surface-variant ml-1 uppercase">
                  HRS
                </span>
              </span>
            </div>
          </div>

          {/* Weekly Chart (Bento Style) */}
          <div className="grid grid-cols-7 gap-2 h-48 items-end p-6 glass-card rounded-lg relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
            {[
              { h: "40%", color: "bg-surface-container-highest", label: "M", active: false },
              { h: "65%", color: "bg-surface-container-highest", label: "T", active: false },
              { h: "85%", color: "bg-primary", label: "W", active: true, glow: true },
              { h: "45%", color: "bg-surface-container-highest", label: "T", active: false },
              { h: "75%", color: "bg-surface-container-highest", label: "F", active: false },
              { h: "95%", color: "bg-secondary", label: "S", active: false, glow: true },
              { h: "30%", color: "bg-surface-container-highest", label: "S", active: false },
            ].map((bar, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group h-full justify-end">
                <div
                  className={`w-full ${bar.color} rounded-t-full ${
                    !bar.glow ? "group-hover:bg-primary/20 transition-colors" : ""
                  }`}
                  style={{
                    height: bar.h,
                    ...(bar.glow && bar.color === "bg-primary"
                      ? { boxShadow: "0 0 20px rgba(188,255,95,0.3)" }
                      : bar.glow && bar.color === "bg-secondary"
                      ? { boxShadow: "0 0 20px rgba(103,156,255,0.3)" }
                      : {}),
                  }}
                ></div>
                <span
                  className={`font-label text-[10px] ${
                    bar.active ? "text-primary font-bold" : "text-on-surface-variant"
                  }`}
                >
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Achievement Badges (Asymmetric Scroll) */}
        <motion.section {...fadeIn} transition={{ duration: 0.5, delay: 0.15 }}>
          <h3 className="font-headline text-lg font-bold tracking-tight mb-4 flex items-center gap-2">
            RECORDS <span className="h-px flex-1 bg-outline-variant/30"></span>
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            <div className="flex-none w-32 aspect-square glass-card rounded-lg flex flex-col items-center justify-center p-4 border-t border-white/5">
              <div className="w-12 h-12 rounded-full bg-tertiary/20 flex items-center justify-center mb-2">
                <span
                  className="material-symbols-outlined text-tertiary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  workspace_premium
                </span>
              </div>
              <span className="font-label text-[10px] text-on-surface-variant text-center leading-tight">
                Fastest 5K
              </span>
              <span className="font-headline text-sm font-black text-tertiary">19:42</span>
            </div>
            <div className="flex-none w-32 aspect-square glass-card rounded-lg flex flex-col items-center justify-center p-4 border-t border-white/5">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  local_fire_department
                </span>
              </div>
              <span className="font-label text-[10px] text-on-surface-variant text-center leading-tight">
                Streak
              </span>
              <span className="font-headline text-sm font-black text-primary">12 DAYS</span>
            </div>
            <div className="flex-none w-32 aspect-square glass-card rounded-lg flex flex-col items-center justify-center p-4 border-t border-white/5 opacity-50">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-secondary">distance</span>
              </div>
              <span className="font-label text-[10px] text-on-surface-variant text-center leading-tight">
                Distance
              </span>
              <span className="font-headline text-sm font-black">250 MI</span>
            </div>
          </div>
        </motion.section>

        {/* Recent History (Editorial List) */}
        <motion.section {...fadeIn} transition={{ duration: 0.5, delay: 0.3 }} className="space-y-4">
          <h3 className="font-headline text-lg font-bold tracking-tight flex items-center gap-2">
            HISTORY <span className="h-px flex-1 bg-outline-variant/30"></span>
          </h3>
          <div className="space-y-3">
            {/* Activity Item 1 */}
            <div className="glass-card p-5 rounded-lg flex items-center gap-5 group active:scale-[0.98] transition-all">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBGE6_kUvDRBmVit4fwQtDaXyIYwrrbXCg8gN6kQAwCWU_ATYgReH4k6DdnT3ER1u5zfKwSYzkRV5_SvCrnpmuHpM4FVJIEhrFnVGjIVwUjFGrD6fn0dyRcaNSx-Aff9rV9zA6mI1FVuBWPEKnvOB6EsIanm28aZstRlown2bsT6plY8ND86-Qu4_2fZ8UmEZQ_gfsburaVUhEkW6hL41qLyHkZwtOpOPh7OyD2r7uDLhKDxmboSvqIlfZWcZfvNwwUcHEMnjLUtE"
                  alt="Workout"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-headline font-black text-lg tracking-tight truncate uppercase">
                    Upper Body Blast
                  </h4>
                  <span className="font-label text-[10px] text-on-surface-variant uppercase">
                    Today
                  </span>
                </div>
                <div className="flex gap-4 mt-1">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-secondary text-sm">schedule</span>
                    <span className="font-label text-xs text-on-surface-variant">45m</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-sm">
                      local_fire_department
                    </span>
                    <span className="font-label text-xs text-on-surface-variant">320 kcal</span>
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-[#bcff5f]">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>

            {/* Activity Item 2 */}
            <div className="glass-card p-5 rounded-lg flex items-center gap-5 group active:scale-[0.98] transition-all">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDF8l71YXyILdQHcDyqIy7ez4XdoRcB6t1Cp44YyIgtPTqn8_nvKDp2yVyP54y2CM5QaP-TzgY-f1btyAewo0hPhGyteTy9mAmIdqW6uEHPBlEbghDtP0RNA8y1v0MBg78AtKxyOaEH8Q4qekQ0oQR-zmT7VrJnDv5GA5DiWdCdzYqcPqHVBNZJ9sNvImnfrEUA1FxybZ5s0x4vHqyh-oE0xuXtnMwzk5lZ-FFvdWmIbmmOv6UFHg3DfSklm0thP_F4zuVYQeG-uBQ"
                  alt="Trail Run"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-headline font-black text-lg tracking-tight truncate uppercase">
                    Morning Trail Run
                  </h4>
                  <span className="font-label text-[10px] text-on-surface-variant uppercase">
                    Yesterday
                  </span>
                </div>
                <div className="flex gap-4 mt-1">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-secondary text-sm">distance</span>
                    <span className="font-label text-xs text-on-surface-variant">6.2 mi</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-sm">pace</span>
                    <span className="font-label text-xs text-on-surface-variant">8:12 /mi</span>
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-[#bcff5f]">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>

            {/* Activity Item 3 */}
            <div className="glass-card p-5 rounded-lg flex items-center gap-5 group active:scale-[0.98] transition-all">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkO7cyCskzJTLV9E_HOWNSVH7PSqBNrnbg2EGwq9S5TEO03kbMMYRFfSdZ939fYxBDOgR8CqLaSGmo2Ra7KiEUQTRgDVESuL89HAHskTXY4dneYAKou0NxtKrq6QWLy_G3WHgXVhs_UYSVYTWaLWvdpTnW7l3vzOfFtleEOuMWGqs54KlTI3GlFVPNAmQW7TDk1H1tMU2dzQRv86miySMD-_zdsTX8qKzZeI-PVG59QLt1ADUsZm4qFK6aWK2ip-7gIsg1oh33yF8"
                  alt="HIIT"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-headline font-black text-lg tracking-tight truncate uppercase">
                    HIIT Recovery
                  </h4>
                  <span className="font-label text-[10px] text-on-surface-variant uppercase">
                    Oct 24
                  </span>
                </div>
                <div className="flex gap-4 mt-1">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-secondary text-sm">favorite</span>
                    <span className="font-label text-xs text-on-surface-variant">118 bpm</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-sm">bolt</span>
                    <span className="font-label text-xs text-on-surface-variant">Moderate</span>
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-[#bcff5f]">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <BottomNav />
    </>
  );
}
