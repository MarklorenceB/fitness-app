"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-background font-body selection:bg-primary selection:text-on-primary min-h-screen flex flex-col overflow-x-hidden">
      <main className="flex-grow flex flex-col relative">
        {/* Background Asset Section */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background z-10"></div>
          <img
            alt="athlete silhouette"
            className="w-full h-[530px] object-cover object-center grayscale-[0.4] brightness-[0.7]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3ojfIaRSg2nT7nAYXJd1algfNv91uOKUhe8eA56PPddrnutpS_q8Sy7TK9GX9IpNHlOhKoavZlBeWoOhocp6iOkdo9BgTYwZhl2ntZlR6OnG1ycqqLvNU3ejGQ4QJZ20zfYHQxWEAPbMSJRU3Lk6sXyCRIG5CgypxJ32DM0PSXMOfi8zDILF1JUuBqijmV4EapOphe8kCPB8Z7uEF5DoAcgwvtS8Srq23CBaqL_AAZ3ZHKHTgb63WJM0YiVpsIqX-o1OOIua0mN4"
          />
        </div>

        {/* Content Canvas */}
        <div className="relative z-20 flex flex-col justify-end px-6 pb-12 pt-24 min-h-screen">
          {/* Branding/Hero Header */}
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-headline font-black text-6xl tracking-tighter uppercase text-primary italic leading-[0.85] text-glow mb-4">
              KINETIC
            </h1>
            <p className="font-body text-on-surface-variant text-lg leading-relaxed max-w-[280px]">
              Precision performance.{" "}
              <span className="text-on-surface font-bold">Unleash your pulse.</span>
            </p>
          </motion.div>

          {/* Login/Signup Glass Card */}
          <motion.div
            className="glass-panel rounded-lg p-8 shadow-[0_0_40px_rgba(188,255,95,0.06)] ring-1 ring-outline-variant/20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              {/* Social Login */}
              <button
                onClick={() => router.push("/dashboard")}
                className="w-full bg-surface-bright/80 hover:bg-surface-bright text-on-surface py-4 px-6 rounded-full flex items-center justify-center gap-3 transition-all active:scale-95 duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="currentColor"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="currentColor"
                  />
                </svg>
                <span className="font-label font-bold tracking-tight">Continue with Google</span>
              </button>

              <div className="flex items-center gap-4 py-2">
                <div className="h-px flex-grow bg-outline-variant/30"></div>
                <span className="text-on-surface-variant font-label text-[10px] tracking-widest uppercase">
                  Or email
                </span>
                <div className="h-px flex-grow bg-outline-variant/30"></div>
              </div>

              {/* Input Fields */}
              <div className="space-y-4">
                <div className="group relative">
                  <label className="absolute left-0 -top-2.5 text-primary text-[10px] font-bold tracking-widest uppercase opacity-0 group-focus-within:opacity-100 transition-all duration-300">
                    Email Address
                  </label>
                  <input
                    className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant/50 font-label"
                    placeholder="Email Address"
                    type="email"
                  />
                </div>
                <div className="group relative">
                  <label className="absolute left-0 -top-2.5 text-primary text-[10px] font-bold tracking-widest uppercase opacity-0 group-focus-within:opacity-100 transition-all duration-300">
                    Password
                  </label>
                  <input
                    className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant/50 font-label"
                    placeholder="Password"
                    type="password"
                  />
                </div>
              </div>

              {/* Main Action */}
              <div className="space-y-4 pt-4">
                <motion.button
                  onClick={() => router.push("/dashboard")}
                  className="kinetic-gradient w-full py-5 rounded-full text-on-primary font-headline font-black uppercase tracking-tight text-lg shadow-[0_10px_30px_rgba(188,255,95,0.2)] active:scale-95 duration-200"
                  whileTap={{ scale: 0.95 }}
                >
                  Start Training
                </motion.button>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-on-surface-variant font-label text-sm">
                    Don&apos;t have an account?{" "}
                    <button className="text-primary font-bold ml-1">Sign Up</button>
                  </p>
                  <button className="text-on-surface-variant/60 font-label text-xs uppercase tracking-widest pt-2">
                    Forgot Password?
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Footer Legal */}
          <motion.div
            className="mt-8 px-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-[10px] text-on-surface-variant/40 leading-relaxed font-label uppercase tracking-widest">
              By continuing, you agree to Kinetic&apos;s <br />
              <span className="underline decoration-primary/30 underline-offset-4">
                Terms of Service
              </span>{" "}
              &{" "}
              <span className="underline decoration-primary/30 underline-offset-4">
                Privacy Policy
              </span>
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
