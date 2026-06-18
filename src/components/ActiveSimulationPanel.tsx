import React from 'react';
import { Play, Pause, Bell, Calendar, HelpCircle } from 'lucide-react';

interface ActiveSimulationPanelProps {
  currentHour: number;
  currentMinute: number;
  selectedDay: number; // 0-6 index
  isLiveTime: boolean;
  onHourChange: (hour: number) => void;
  onMinuteChange: (minute: number) => void;
  onDayChange: (day: number) => void;
  onToggleTimeMode: () => void;
  triggeredNotifications: string[];
}

export const ActiveSimulationPanel: React.FC<ActiveSimulationPanelProps> = ({
  currentHour,
  currentMinute,
  selectedDay,
  isLiveTime,
  onHourChange,
  onMinuteChange,
  onDayChange,
  onToggleTimeMode,
  triggeredNotifications,
}) => {
  const formatTime = (h: number, m: number) => {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 === 0 ? 12 : h % 12;
    const displayMinute = m < 10 ? `0${m}` : m;
    return `${displayHour}:${displayMinute} ${ampm}`;
  };

  const weekdays = [
    'Sunday (Ar Rahman)',
    'Monday (Surath Thabaraka)',
    'Tuesday (Surath Vakiya)',
    'Wednesday (Surath Sajadha)',
    'Thursday (Yaseen)',
    'Friday (Al Kahf)',
    'Saturday (Surath Luqman)',
  ];

  return (
    <div className="w-full max-w-5xl mx-auto mt-4 px-4">
      <div className="bg-black/60 border border-white/15 p-6 rounded-[32px] backdrop-blur-xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-5 border-b border-white/10 pb-4">
          <div>
            <h2 id="ref-sim-title" className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#93C572] animate-ping" />
              Daily Fit Simulation Cockpit
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Control the time of day and schedule rules to trigger smart alarms, repeat warnings, and custom Quran modules.
            </p>
          </div>
          <button
            onClick={onToggleTimeMode}
            className={`flex items-center gap-2 py-1.5 px-4 rounded-full text-xs font-semibold transition-all duration-300 ${
              isLiveTime
                ? 'bg-[#93C572]/20 text-[#93C572] border border-[#93C572]/40'
                : 'bg-white/10 text-white border border-white/20'
            }`}
          >
            {isLiveTime ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isLiveTime ? 'Auto-Advancing Simulator Active' : 'Manual Simulation Paused'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Weekday selector */}
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-mono uppercase text-gray-400 tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#93C572]" /> Choose Simulation Weekday
            </label>
            <select
              value={selectedDay}
              onChange={(e) => onDayChange(Number(e.target.value))}
              className="bg-zinc-900 border border-white/15 text-white py-2 px-3 rounded-xl text-sm focus:outline-none focus:border-[#93C572] cursor-pointer"
            >
              {weekdays.map((day, idx) => (
                <option key={idx} value={idx}>
                  {day}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-gray-500 italic mt-1 leading-normal">
              Note: Skillmount classes run Mon-Fri only. Recitation Surah adjusts automatically based on this.
            </span>
          </div>

          {/* Time control sliders */}
          <div className="flex flex-col gap-3 justify-center">
            <div>
              <div className="flex justify-between text-xs font-mono text-gray-300 mb-1">
                <span>Hour: {currentHour.toString().padStart(2, '0')}</span>
                <span className="text-[#93C572] font-bold text-sm bg-black/40 px-2 rounded">
                  {formatTime(currentHour, currentMinute)}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="23"
                value={currentHour}
                disabled={isLiveTime}
                onChange={(e) => onHourChange(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#93C572] disabled:opacity-50"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-gray-300 mb-1">
                <span>Minute: {currentMinute.toString().padStart(2, '0')}</span>
              </div>
              <input
                type="range"
                min="0"
                max="59"
                value={currentMinute}
                disabled={isLiveTime}
                onChange={(e) => onMinuteChange(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#93C572] disabled:opacity-50"
              />
            </div>
          </div>

          {/* Log / Push notification stack inside cockpit */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-mono uppercase text-gray-400 tracking-wider flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-orange-400 animate-bounce" /> Smart Alarm Alerts Triggered
            </span>
            <div className="flex-1 bg-zinc-950 rounded-xl p-3 border border-white/10 overflow-y-auto max-h-32 scrollbar-none font-mono text-[10px] text-gray-300 flex flex-col gap-1.5 min-h-[90px]">
              {triggeredNotifications.length === 0 ? (
                <div className="text-gray-500 italic h-full flex items-center justify-center">
                  No active alarm warnings right now. Complete tasks on time!
                </div>
              ) : (
                triggeredNotifications.map((notif, idx) => (
                  <div
                    key={idx}
                    className="py-1 px-2.5 rounded bg-[#93C572]/5 text-[#93C572] border border-[#93C572]/10 flex items-center gap-1.5 font-bold"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-[#93C572] rounded-full shrink-0" />
                    {notif}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
