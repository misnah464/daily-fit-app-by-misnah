import React from 'react';
import { Wifi, Battery, Signal, ShieldCheck, Stars, RotateCcw } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  simulatedTime: string;
  simulatedDay: string;
  onResetData: () => void;
  onSaveProgress: () => void;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  simulatedTime,
  simulatedDay,
  onResetData,
  onSaveProgress,
}) => {
  return (
    <div id="phone-container" className="relative flex flex-col items-center justify-center min-h-screen py-8 px-4 bg-radial from-[#121810] to-[#040604] overflow-hidden">
      {/* Dynamic Background Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translated-y-1/2 w-96 h-96 bg-[#93C572]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translated-y-1/2 w-96 h-96 bg-[#000000]/30 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container Layout */}
      <div className="relative w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-8 z-10">
        
        {/* Info & Settings Panel Left (Desktop view) */}
        <div className="w-full lg:w-80 flex flex-col gap-5 text-gray-300">
          <div className="p-6 bg-black/40 border border-white/10 rounded-3xl backdrop-blur-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#93C572]/10 text-[#93C572] border border-[#93C572]/20 mb-4 animate-pulse">
              <Stars className="w-3.5 h-3.5" />
              Misnah's Private Coach
            </span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
              Daily <span className="text-[#93C572]">Fit</span>
            </h1>
            <p className="mt-2 text-sm text-gray-400 font-sans leading-relaxed">
              Premium habit, prayer, savings, and productivity tracker with real-time AI guidance and alarm notifications.
            </p>
          </div>

          <div className="p-5 bg-black/40 border border-white/10 rounded-3xl backdrop-blur-md flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider">Device System Control</h3>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs bg-white/5 py-2 px-3 rounded-xl border border-white/5">
                <span className="text-gray-400 font-mono">Date</span>
                <span className="text-[13px] text-white font-medium">{simulatedDay}</span>
              </div>
              <div className="flex justify-between items-center text-xs bg-white/5 py-2 px-3 rounded-xl border border-white/5">
                <span className="text-gray-400 font-mono">Simulated Time</span>
                <span className="text-[13px] text-[#93C572] font-semibold">{simulatedTime}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                id="btn-reset-data"
                onClick={onResetData}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all duration-200 active:scale-95"
                title="Reset all simulated habit progress and scores back to starting defaults."
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Life
              </button>
              <button
                id="btn-save-progress"
                onClick={onSaveProgress}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium bg-[#93C572]/10 hover:bg-[#93C572]/20 text-[#93C572] border border-[#93C572]/20 transition-all duration-200 active:scale-95"
                title="Saves tracker state to persistent offline storage."
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Save State
              </button>
            </div>
          </div>
        </div>

        {/* The Physical Simulated Mobile Device Wrapper */}
        <div className="relative w-[385px] h-[780px] bg-[#0c0d0c] rounded-[60px] p-3.5 shadow-[0_0_80px_rgba(147,197,114,0.15)] border-4 border-gray-800/80 ring-[14px] ring-black ring-offset-0 flex-shrink-0 transition-all duration-300">
          
          {/* Bezel Gloss & Screen Glare Layer */}
          <div className="absolute inset-4 rounded-[46px] pointer-events-none border border-white/5 bg-gradient-to-tr from-transparent via-white/5 to-transparent z-40" />

          {/* Device Side Buttons Mockup */}
          <div className="absolute -left-1.5 top-28 w-1 h-14 bg-gray-700 rounded-r-md" />
          <div className="absolute -left-1.5 top-48 w-1 h-10 bg-gray-700 rounded-r-md" />
          <div className="absolute -left-1.5 top-62 w-1 h-10 bg-gray-700 rounded-r-md" />
          <div className="absolute -right-1.5 top-36 w-1 h-16 bg-gray-700 rounded-l-md" />

          {/* Smartphone Screen Portion */}
          <div className="relative w-full h-full bg-[#0c0d0c] rounded-[46px] overflow-hidden flex flex-col border border-black/80 shadow-inner">
            
            {/* Status Bar */}
            <div className="relative h-11 w-full bg-black flex items-center justify-between px-7 select-none z-30">
              <span className="text-[13px] text-white font-medium font-sans animate-fade-in">
                {simulatedTime.split(' ')[0]}
              </span>
              
              {/* iOS / Android Camera Notch */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-28 h-6 bg-black rounded-full border border-white/5 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900/90 border border-teal-950/80 mr-12" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-950" />
              </div>

              <div className="flex items-center gap-1.5 text-white/90">
                <Signal className="w-3.5 h-3.5 fill-white/80 shrink-0" />
                <Wifi className="w-3.5 h-3.5 shrink-0" />
                <div className="flex items-center gap-0.5 ml-0.5">
                  <span className="text-[10px] font-mono leading-none">98%</span>
                  <Battery className="w-4 h-4 shrink-0 rotate-180" />
                </div>
              </div>
            </div>

            {/* Simulated App Screen Canvas */}
            <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative scrollbar-none">
              {children}
            </div>

            {/* Smart Phone Home Safety Bar indicator */}
            <div className="relative h-7 w-full bg-black/95 flex items-center justify-center z-30 select-none">
              <div className="w-32 h-1 bg-white/25 rounded-full" />
            </div>

          </div>
        </div>

        {/* Dynamic Tips Panel Right (Desktop view) */}
        <div className="w-full lg:w-80 flex flex-col gap-4 text-sm text-gray-400">
          <div className="p-5 bg-black/40 border border-white/10 rounded-3xl backdrop-blur-md">
            <h3 className="text-xs font-mono uppercase text-[#93C572] tracking-wider mb-2 font-semibold">Misnah's Quran Guide</h3>
            <p className="text-[13px] text-gray-300 leading-relaxed">
              Quran Track automatically aligns with Islamic day recitation habits:
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-gray-400 font-mono">
              <li>• Mon: Surath Thabaraka</li>
              <li>• Tue: Surath Vakiya</li>
              <li>• Wed: Surath Sajadha</li>
              <li>• Thu: Yaseen</li>
              <li>• Fri: Al Kahf</li>
              <li>• Sat: Surath Luqman</li>
              <li>• Sun: Ar Rahman</li>
            </ul>
          </div>

          <div className="p-5 bg-[#93C572]/5 border border-[#93C572]/10 rounded-3xl backdrop-blur-md">
            <h3 className="text-xs font-mono uppercase text-white tracking-wider mb-2 font-semibold">Alarm Checklist Rule</h3>
            <p className="text-xs text-gray-300 leading-normal">
              If an active task passes its simulated time, it triggers a warning with voice playback and repeat reminders. Tap "Done" to achieve perfection and earn a high score.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
