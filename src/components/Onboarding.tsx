import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Trophy, Heart, Coins, ShieldAlert } from 'lucide-react';

interface OnboardingProps {
  onStart: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onStart }) => {
  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0e0f0d] via-[#121611] to-[#040504] relative select-none text-white h-full overflow-y-auto">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#93C572]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Mock Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center pt-8"
      >
        <div className="relative w-28 h-28 rounded-3xl p-1 bg-black border-2 border-[#93C572] overflow-hidden shadow-[0_0_20px_rgba(147,197,114,0.3)]">
          <img
            src="/src/assets/images/daily_fit_logo_1781752213083.jpg"
            alt="Daily Fit Logo"
            className="w-full h-full object-cover rounded-2xl"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Failback if path is renamed or missing
              (e.currentTarget as HTMLImageElement).src = 'https://picsum.photos/seed/dailyfit/200/200';
            }}
          />
        </div>
        <h2 className="text-2xl font-black mt-4 tracking-tight">
          DAILY <span className="text-[#93C572]">FIT</span>
        </h2>
        <span className="text-[11px] font-mono text-gray-500 uppercase tracking-widest mt-1">
          Developed for Misnah
        </span>
      </motion.div>

      {/* Interactive Value Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="my-6 space-y-3.5"
      >
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-950/60 border border-white/5 backdrop-blur-md">
          <div className="w-10 h-10 rounded-xl bg-[#93C572]/10 flex items-center justify-center border border-[#93C572]/20 shrink-0">
            <Trophy className="w-5 h-5 text-[#93C572]" />
          </div>
          <div>
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider">Day Approval System</h4>
            <p className="text-xs text-gray-300 mt-0.5 font-sans">
              Achieve 100% completion on mandatory tasks to secure the seal & trust rating of Daily Fit.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-950/60 border border-white/5 backdrop-blur-md">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shrink-0">
            <Heart className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider">Faith & Wellness Log</h4>
            <p className="text-xs text-gray-300 mt-0.5 font-sans">
              Dynamic tracking for Quran Recitation schedules, Subahi / afternoon prayers, and 17 glasses water goal.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-950/60 border border-white/5 backdrop-blur-md">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shrink-0">
            <Coins className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider">GPay Savings Lock</h4>
            <p className="text-xs text-gray-300 mt-0.5 font-sans">
              Secure the daily ₹150 deposit discipline with simulated deposit execution and streak tracking.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-950/60 border border-white/5 backdrop-blur-md">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20 shrink-0">
            <ShieldAlert className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider">Voice & repeat Alarms</h4>
            <p className="text-xs text-gray-300 mt-0.5 font-sans">
              Missed item alerts repeating every 15 minutes if unfulfilled. Stay focused with voice coaching prompts.
            </p>
          </div>
        </div>
      </motion.div>

      {/* App Start Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="pb-8"
      >
        <button
          id="btn-get-started"
          onClick={onStart}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#93C572] hover:bg-[#a3d982] text-black font-bold tracking-tight text-sm shadow-[0_4px_25px_rgba(147,197,114,0.3)] hover:shadow-[0_4px_30px_rgba(147,197,114,0.5)] transition-all duration-300 active:scale-95"
        >
          Let's Get Fit, Misnah
          <ArrowRight className="w-4 h-4 text-black stroke-[3px]" />
        </button>
        <p className="text-center text-[10px] text-gray-500 font-mono mt-4 uppercase tracking-widest">
          Version 4.2.0 • Premium Life Coach App
        </p>
      </motion.div>
    </div>
  );
};
