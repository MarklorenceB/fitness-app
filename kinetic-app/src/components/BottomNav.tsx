"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: "grid_view", label: "DASH" },
  { href: "/activity", icon: "fitness_center", label: "TRAIN" },
  { href: "/history", icon: "favorite", label: "PULSE" },
  { href: "/profile", icon: "settings", label: "GEAR" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-4 bg-[#0a0f13]/80 backdrop-blur-2xl z-50 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.4)]">
      {navItems.map(({ href, icon, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center active:scale-90 duration-300 ${
              active
                ? "text-[#bcff5f] bg-[#bcff5f]/10 rounded-full px-4 py-2"
                : "text-slate-500 hover:text-[#bcff5f] transition-colors"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {icon}
            </span>
            <span className="font-['Manrope'] font-bold text-[10px] tracking-widest uppercase mt-1">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
