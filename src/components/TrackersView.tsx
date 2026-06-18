import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassWater, Plus, Minus, Compass, BookOpen, Coins, CheckCircle, Flame, Star, Sparkles, Check } from 'lucide-react';
import { DayProgress } from '../types';

interface TrackersViewProps {
  progress: DayProgress;
  onUpdateWater: (amount: number) => void;
  onTogglePrayer: (prayerName: 'subahi' | 'luhr' | 'asar' | 'marib' | 'ishah') => void;
  onToggleSavings: () => void;
  onToggleQuranDaily: () => void;
}

export const TrackersView: React.FC<TrackersViewProps> = ({
  progress,
  onUpdateWater,
  onTogglePrayer,
  onToggleSavings,
  onToggleQuranDaily,
}) => {
  const [showTransactionAnimation, setShowTransactionAnimation] = useState(false);

  // GPay Deposit Simulation Action
  const triggerGPayDeposit = () => {
    if (progress.savingsDeposited) return; // already done

    setShowTransactionAnimation(true);
    onToggleSavings();

    // Reset animation overlay after 2 seconds
    setTimeout(() => {
      setShowTransactionAnimation(false);
    }, 2500);
  };

  const waterPercent = Math.min(100, Math.round((progress.waterDrank / 17) * 100));

  // Prayer statistics helper
  const prayerCount = Object.values(progress.prayersCompleted).filter(Boolean).length;
  const prayerConsistency = Math.round((prayerCount / 5) * 100);

  return (
    <div className="p-4 flex flex-col gap-5 text-white bg-black h-full select-none relative overflow-y-auto">
      
      {/* Transaction Success Overlay Modal */}
      <AnimatePresence>
        {showTransactionAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 text-center select-none"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-[#121612] border border-[#93C572]/40 rounded-3xl p-6 flex flex-col items-center gap-4 shadow-2xl max-w-xs"
            >
              <div className="w-16 h-16 rounded-full bg-[#93C572]/20 flex items-center justify-center border border-[#93C572]/40 animate-pulse">
                <Check className="w-10 h-10 text-[#93C572] stroke-[3px]" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#93C572] font-black uppercase tracking-widest block bg-[#93C572]/10 py-1 px-2.5 rounded-full mb-1">
                  GPAY SUCCESS
                </span>
                <h3 className="text-xl font-bold text-white">₹150 Transferred!</h3>
                <p className="text-xs text-gray-400 mt-1 font-sans">
                  "Perfect discipline, Misnah! GPay savings deposit secured for today."
                </p>
              </div>
              <div className="w-full h-px bg-white/10 my-1" />
              <div className="text-[10px] font-mono text-gray-400">
                Savings Streak: <span className="text-[#93C572] font-extrabold">30d streak</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-b border-white/10 pb-2">
        <h2 className="text-xl font-bold tracking-tight">Additional Trackers</h2>
        <p className="text-xs text-gray-500 mt-0.5">Misnah's private micro trackers</p>
      </div>

      {/* 1. Water Tracker with Fluid Progress Visuals */}
      <div className="bg-zinc-950/40 p-5 rounded-3xl border border-white/5 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex gap-2.5 items-center">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
              <GlassWater className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-none">Water Tracker</h3>
              <span className="text-[10px] font-mono text-zinc-500">Goal: 17 Glasses / day</span>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/15 py-1 px-2.5 rounded-full">
            {waterPercent}% Hydrated
          </span>
        </div>

        {/* Visual Glass counts & Controls */}
        <div className="flex justify-between items-center rounded-2xl bg-zinc-950/80 p-3.5 border border-white/5">
          <button
            onClick={() => onUpdateWater(-1)}
            disabled={progress.waterDrank <= 0}
            className="w-10 h-10 rounded-xl bg-zinc-900 hover:bg-zinc-800 flex items-center justify-center border border-white/5 text-gray-300 disabled:opacity-40 select-none active:scale-90 transition"
          >
            <Minus className="w-4 h-4" />
          </button>
          
          <div className="flex flex-col items-center justify-center">
            <span id="txt-water-count" className="text-3xl font-black font-mono leading-none tracking-tight text-white">
              {progress.waterDrank}
            </span>
            <span className="text-[10px] font-mono text-zinc-550 uppercase mt-1">Glasses Logged</span>
          </div>

          <button
            onClick={() => onUpdateWater(1)}
            className="w-10 h-10 rounded-xl bg-[#93C572]/10 hover:bg-[#93C572]/20 text-[#93C572] flex items-center justify-center border border-[#93C572]/20 select-none active:scale-90 transition"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Fluid level bar indicator */}
        <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-white/5 relative">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${waterPercent}%` }}
          />
        </div>
      </div>

      {/* 2. Prayer Tracker with Consistency Metrics */}
      <div className="bg-zinc-950/40 p-5 rounded-3xl border border-white/5 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2.5 items-center">
            <div className="w-9 h-9 rounded-xl bg-[#93C572]/10 flex items-center justify-center border border-[#93C572]/20 text-[#93C572]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-none">Prayer Log</h3>
              <span className="text-[10px] font-mono text-zinc-500">5 Daily Niskaram</span>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-[#93C572] bg-[#93C572]/15 py-1 px-2.5 rounded-full">
            {prayerConsistency}% Consistent
          </span>
        </div>

        {/* Prayers check list logs */}
        <div className="grid grid-cols-5 gap-1.5">
          {Object.entries(progress.prayersCompleted).map(([prayer, checked]) => (
            <button
              key={prayer}
              onClick={() => onTogglePrayer(prayer as any)}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition duration-300 capitalize ${
                checked
                  ? 'bg-zinc-900 text-[#93C572] border-[#93C572]/40 shadow-[inset_0_0_10px_rgba(147,197,114,0.05)]'
                  : 'bg-zinc-950 border-white/5 hover:border-white/10 hover:bg-zinc-900/40 text-gray-400'
              }`}
            >
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center border text-[11px] font-bold ${
                checked ? 'bg-[#93C572]/15 border-[#93C572]' : 'border-zinc-850'
              }`}>
                {checked ? <Check className="w-3.5 h-3.5 stroke-[3px]" /> : prayer[0].toUpperCase()}
              </div>
              <span className="text-[9px] font-mono tracking-tight text-center">{prayer}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Quran Recitation Tracker */}
      <div className="bg-zinc-950/40 p-5 rounded-3xl border border-white/5 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2.5 items-center">
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center border border-violet-500/20 text-violet-400">
              <BookOpen className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-none">Quran Tracker</h3>
              <span className="text-[10px] font-mono text-zinc-500">Scheduled Surahs recitation metrics</span>
            </div>
          </div>
          <div className="text-xs font-mono font-bold text-violet-400 bg-violet-500/15 py-1 px-2.5 rounded-full">
            {progress.quranCompleted.daily ? 'Done' : 'Pending'}
          </div>
        </div>

        {/* Current Recitation Row */}
        <div className="p-3.5 rounded-2.5xl bg-zinc-950 border border-white/5 flex justify-between items-center bg-gradient-to-r from-violet-950/10 to-transparent">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Surah Of Today</span>
            <span className="text-xs font-semibold text-white">{progress.quranCompleted.surahName}</span>
          </div>

          <button
            onClick={onToggleQuranDaily}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center gap-1.5 select-none ${
              progress.quranCompleted.daily
                ? 'bg-violet-500/25 text-violet-300 border border-violet-500/20'
                : 'bg-violet-500 text-white hover:bg-violet-400 active:scale-95'
            }`}
          >
            {progress.quranCompleted.daily ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" /> Checked
              </>
            ) : (
              'Check Recitation'
            )}
          </button>
        </div>

        {/* Weekly/Monthly analytics breakdown mock summary */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-400 font-mono">
          <div className="bg-zinc-950/80 border border-white/5 p-2 rounded-xl">
            <span className="text-[9px] text-gray-500 block uppercase">Daily Recite</span>
            <span className="text-white font-bold mt-1 block">85%</span>
          </div>
          <div className="bg-zinc-950/80 border border-white/5 p-2 rounded-xl">
            <span className="text-[9px] text-gray-500 block uppercase">Weekly Goal</span>
            <span className="text-white font-bold mt-1 block">3 / 7 Surahs</span>
          </div>
          <div className="bg-zinc-950/80 border border-white/5 p-2 rounded-xl">
            <span className="text-[9px] text-gray-500 block uppercase">Monthly Goal</span>
            <span className="text-white font-bold mt-1 block">14 / 30 recitation</span>
          </div>
        </div>
      </div>

      {/* 4. GPay Savings Tracker with simulated button */}
      <div className="bg-zinc-950/40 p-5 rounded-3xl border border-white/5 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2.5 items-center">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 text-orange-400">
              <Coins className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-none">Savings Tracker</h3>
              <span className="text-[10px] font-mono text-zinc-500">Daily Goal: ₹150 / day</span>
            </div>
          </div>
          {progress.savingsDeposited ? (
            <span className="text-[11px] font-bold text-[#93C572] bg-[#93C572]/15 py-1 px-3 rounded-full border border-[#93C572]/30 flex items-center gap-1">
              <Star className="w-3 h-3 fill-[#93C572]" /> Active savings
            </span>
          ) : (
            <span className="text-[11px] font-bold text-orange-400 bg-orange-500/15 py-1 px-3 rounded-full border border-orange-500/30">
              ₹150 Locked
            </span>
          )}
        </div>

        {/* Deposit simulated click button */}
        <div className="flex flex-col gap-2">
          <button
            onClick={triggerGPayDeposit}
            disabled={progress.savingsDeposited}
            className={`w-full py-4.5 px-4 rounded-2xl flex items-center justify-center gap-2.5 text-sm font-bold tracking-tight select-none border transition-all ${
              progress.savingsDeposited
                ? 'bg-zinc-900 border-zinc-800 text-gray-500 cursor-not-allowed'
                : 'bg-orange-500 hover:bg-orange-400 text-white border-orange-400 shadow-[0_4px_20px_rgba(249,115,22,0.25)] active:scale-95'
            }`}
          >
            <Coins className="w-4.5 h-4.5" />
            {progress.savingsDeposited ? '✓ Deposited ₹150 to GPay Savings' : 'Deposit ₹150 via GPay Simulator'}
          </button>
        </div>

        {/* Multi-tier target summary parameters */}
        <div className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-400">
          <div className="bg-zinc-950/80 border border-white/5 p-3 rounded-xl flex justify-between items-center">
            <span className="text-gray-500">Weekly Target</span>
            <span className="font-bold text-white">₹1,050</span>
          </div>

          <div className="bg-zinc-950/80 border border-white/5 p-3 rounded-xl flex justify-between items-center">
            <span className="text-gray-500">Monthly Target</span>
            <span className="font-bold text-white">₹4,500</span>
          </div>

          <div className="bg-zinc-950/80 border border-white/5 p-3 rounded-xl flex justify-between items-center">
            <span className="text-gray-500">Yearly Goal</span>
            <span className="font-bold text-[#93C572]">₹54,750</span>
          </div>

          <div className="bg-zinc-950/80 border border-white/5 p-3 rounded-xl flex justify-between items-center">
            <span className="text-gray-500">Realized</span>
            <span className="font-bold text-[#93C572]">₹13,650</span>
          </div>
        </div>
      </div>

    </div>
  );
};
