import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Flame, Sparkles, Trophy, BrainCircuit, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { DayProgress } from '../types';

interface DashboardProps {
  progress: DayProgress;
  onRefreshCoaching: () => void;
  coachingMessage: string;
  isCoachingLoading: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onRefreshCoaching,
  coachingMessage,
  isCoachingLoading,
}) => {
  const mandatoryCount = progress.tasks.filter(t => t.isMandatory).length;
  const completedMandatoryCount = progress.tasks.filter(t => t.isMandatory && t.completed).length;
  const remainingMandatory = mandatoryCount - completedMandatoryCount;

  const totalTasksCount = progress.tasks.length;
  const completedTasksCount = progress.tasks.filter(t => t.completed).length;
  const isApproved = remainingMandatory === 0;

  // Render SVG Circular Progress
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress.scores.overall / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-[#93C572] stroke-[#93C572]';
    if (score >= 70) return 'text-amber-400 stroke-amber-400';
    return 'text-red-400 stroke-red-400';
  };

  const getDayBadge = () => {
    const score = progress.scores.overall;
    if (score === 100) return { title: 'GRANDMASTER DISCIPLINE', emoji: '👑' };
    if (score >= 85) return { title: 'ELITE WARRIOR', emoji: '⚔️' };
    if (score >= 65) return { title: 'RISING STAR', emoji: '✨' };
    return { title: 'ROUTINE APPRENTICE', emoji: '🌱' };
  };

  const badge = getDayBadge();

  return (
    <div className="p-5 flex flex-col gap-5 text-white bg-black h-full select-none">
      
      {/* Top Banner Widget */}
      <div className="flex justify-between items-center bg-zinc-950/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
        <div>
          <h3 className="text-sm font-sans font-semibold text-gray-400">Welcome Back,</h3>
          <h1 className="text-2xl font-black text-white tracking-tight">Misnah</h1>
        </div>
        <div className="flex gap-2">
          {/* Daily Streak Indicator */}
          <div className="bg-orange-500/15 border border-orange-500/30 py-1.5 px-3 rounded-xl flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-400 fill-orange-400 animate-pulse" />
            <span className="text-xs font-mono font-bold text-orange-400">12 Days</span>
          </div>
        </div>
      </div>

      {/* Main Core Progress Circle Widget */}
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-gradient-to-br from-zinc-950/80 to-zinc-900/40 border border-white/5 p-5 rounded-2xl flex items-center justify-between shadow-lg relative overflow-hidden">
          {/* Subtle green decoration */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#93C572]/5 rounded-full blur-2xl" />

          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono tracking-wider uppercase text-gray-500">
              Today's Completion Goal
            </span>
            <h2 className="text-3xl font-black text-white leading-none">
              {progress.scores.overall}% <span className="text-xs font-medium text-gray-400">Score</span>
            </h2>
            <div className="text-xs text-gray-400 mt-1">
              <span className="text-[#93C572] font-semibold">{completedTasksCount}</span> of {totalTasksCount} completed tasks
            </div>
            {remainingMandatory > 0 ? (
              <span className="text-[11px] text-amber-400 flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {remainingMandatory} mandatory remaining!
              </span>
            ) : (
              <span className="text-[11px] text-[#93C572] flex items-center gap-1.5 mt-1 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Mandatory routines approved!
              </span>
            )}
          </div>

          {/* SVG Progress Circle */}
          <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
            <svg className="w-full h-full rotate-270 transform">
              <circle
                cx="56"
                cy="56"
                r={radius}
                className="stroke-zinc-850"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="56"
                cy="56"
                r={radius}
                className={`transition-all duration-700 ease-out ${getScoreColor(progress.scores.overall)}`}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-mono font-bold leading-none">{progress.scores.overall}</span>
              <span className="text-[9px] font-mono uppercase text-gray-500 tracking-wider mt-0.5">Core</span>
            </div>
          </div>
        </div>
      </div>

      {/* Day Approval System Overlay Card */}
      {isApproved ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative overflow-hidden bg-gradient-to-r from-emerald-950/50 to-zinc-950 border-2 border-[#93C572] p-5 rounded-3xl shadow-[0_4px_30px_rgba(147,197,114,0.15)] flex flex-col items-center justify-center text-center gap-2 select-none"
        >
          <div className="absolute inset-0 bg-[#93C572]/5 pointer-events-none" />
          
          <div className="w-12 h-12 rounded-full bg-[#93C572]/15 flex items-center justify-center border border-[#93C572]/30 mb-1">
            <Trophy className="w-6 h-6 text-[#93C572] animate-bounce" />
          </div>

          <h3 className="text-xl font-black text-[#93C572] tracking-widest leading-none drop-shadow">
            ✅ DAY APPROVED
          </h3>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#93C572]/10 border border-[#93C572]/20 rounded-full text-[10px] font-mono text-white/90">
            <span>{badge.emoji} Badge: {badge.title}</span>
          </div>

          <p className="text-xs text-gray-300 mt-2 max-w-sm px-4">
            "Excellent work Misnah! You completed your Daily Fit routine successfully today."
          </p>

          <div className="w-full border-t border-white/10 mt-3 pt-3 flex justify-between px-3 text-[10px] font-mono text-gray-500">
            <div>
              <span className="block text-left text-gray-400">Signed:</span>
              <span className="text-[#93C572] font-semibold">Daily Fit System</span>
            </div>
            <div className="text-right">
              <span className="block text-gray-400">Confidence:</span>
              <span className="text-white font-semibold">99.8% Success Rate</span>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="bg-zinc-950/80 border border-white/5 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1 select-none">
          <AlertCircle className="w-6 h-6 text-amber-500 mb-1" />
          <h4 className="text-xs font-mono font-bold text-amber-500 uppercase">Approval Pending</h4>
          <p className="text-xs text-gray-400 max-w-sm">
            "Misnah, you can still complete this task. Stay focused and continue your routine."
          </p>
        </div>
      )}

      {/* Daily Analysis Engine Metrics Card */}
      <div className="bg-zinc-950/40 border border-white/5 p-5 rounded-2xl">
        <div className="flex items-center gap-1.5 mb-4">
          <BrainCircuit className="w-4 h-4 text-[#93C572]" />
          <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider font-bold">
            Daily Analysis Engine Scores
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Productivity */}
          <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Productivity</span>
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-mono font-bold leading-none text-cyan-400">{progress.scores.productivity}%</span>
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: `${progress.scores.productivity}%` }} />
              </div>
            </div>
          </div>

          {/* Discipline */}
          <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Discipline</span>
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-mono font-bold leading-none text-[#93C572]">{progress.scores.discipline}%</span>
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#93C572]" style={{ width: `${progress.scores.discipline}%` }} />
              </div>
            </div>
          </div>

          {/* Faith */}
          <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Faith</span>
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-mono font-bold leading-none text-emerald-400">{progress.scores.faith}%</span>
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: `${progress.scores.faith}%` }} />
              </div>
            </div>
          </div>

          {/* Health */}
          <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Health</span>
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-mono font-bold leading-none text-teal-400">{progress.scores.health}%</span>
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-teal-400" style={{ width: `${progress.scores.health}%` }} />
              </div>
            </div>
          </div>

          {/* Family */}
          <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Family</span>
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-mono font-bold leading-none text-violet-400">{progress.scores.family}%</span>
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-violet-400" style={{ width: `${progress.scores.family}%` }} />
              </div>
            </div>
          </div>

          {/* Savings */}
          <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
            <span className="text-[10px] font-mono text-gray-500 block uppercase">Savings</span>
            <div className="flex justify-between items-end mt-1">
              <span className="text-lg font-mono font-bold leading-none text-orange-400">{progress.scores.savings}%</span>
              <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-orange-400" style={{ width: `${progress.scores.savings}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal AI Life Coach Feed Suggestions */}
      <div className="bg-zinc-950/40 border border-white/5 p-5 rounded-2xl flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#93C572]" />
            <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider font-bold">
              AI Coach Suggestions
            </h3>
          </div>
          <button
            id="btn-refresh-coach"
            onClick={onRefreshCoaching}
            disabled={isCoachingLoading}
            className="p-1 px-2 text-[10px] font-mono text-zinc-400 hover:text-white hover:bg-white/5 rounded-md border border-white/5 transition flex items-center gap-1 active:scale-95"
            title="Ask life coach for dynamic analytics of daily scores."
          >
            <RefreshCw className={`w-3 h-3 ${isCoachingLoading ? 'animate-spin text-[#93C572]' : ''}`} />
            Analyze Day
          </button>
        </div>

        <div className="bg-black/60 border border-white/5 p-4 rounded-xl min-h-[100px] text-xs leading-relaxed text-gray-300">
          {isCoachingLoading ? (
            <div className="flex flex-col items-center justify-center py-4 gap-2 text-zinc-500">
              <RefreshCw className="w-5 h-5 animate-spin text-[#93C572]" />
              <span className="font-mono text-[10px] animate-pulse">Running discipline neural model...</span>
            </div>
          ) : (
            <p className="whitespace-pre-line font-sans">{coachingMessage}</p>
          )}
        </div>
      </div>

    </div>
  );
};
