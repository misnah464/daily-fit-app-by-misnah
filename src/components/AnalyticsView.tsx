import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Sparkles, Trophy, Calendar, Zap, AlertCircle } from 'lucide-react';

interface AnalyticsViewProps {
  // We can pass customized daily reports histories of the past week
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = () => {
  // Mock historic data representing Misnah's typical high-discipline week
  const weeklyCompletionData = [
    { name: 'Mon', Tasks: 88, Water: 12, Savings: 150 },
    { name: 'Tue', Tasks: 92, Water: 15, Savings: 150 },
    { name: 'Wed', Tasks: 85, Water: 17, Savings: 150 },
    { name: 'Thu', Tasks: 95, Water: 16, Savings: 150 },
    { name: 'Fri', Tasks: 100, Water: 17, Savings: 150 },
    { name: 'Sat', Tasks: 70, Water: 10, Savings: 0 },
    { name: 'Sun', Tasks: 82, Water: 14, Savings: 150 },
  ];

  const prayerConsistencyData = [
    { name: 'Subahi', completed: 96 },
    { name: 'Luhr', completed: 88 },
    { name: 'Asar', completed: 85 },
    { name: 'Marib', completed: 92 },
    { name: 'Ishah', completed: 90 },
  ];

  const screenTimeData = [
    { name: 'Mon', Instagram: 30, YouTube: 30, Allowed: 60 },
    { name: 'Tue', Instagram: 25, YouTube: 40, Allowed: 60 },
    { name: 'Wed', Instagram: 45, YouTube: 25, Allowed: 60 },
    { name: 'Thu', Instagram: 20, YouTube: 35, Allowed: 60 },
    { name: 'Fri', Instagram: 30, YouTube: 30, Allowed: 60 },
    { name: 'Sat', Instagram: 50, YouTube: 60, Allowed: 60 },
    { name: 'Sun', Instagram: 40, YouTube: 45, Allowed: 60 },
  ];

  const quranData = [
    { name: 'Completed recitations', value: 76 },
    { name: 'Missed segments', value: 24 },
  ];

  const QURAN_COLORS = ['#93C572', '#27272a'];

  return (
    <div className="p-4 flex flex-col gap-5 text-white bg-black h-full select-none overflow-y-auto">
      
      {/* Header section */}
      <div className="border-b border-white/10 pb-2">
        <h2 className="text-xl font-bold tracking-tight">Weekly Analytics</h2>
        <p className="text-xs text-gray-500 mt-0.5">Performance audits & trends</p>
      </div>

      {/* 1. Completion & Productivity Chart */}
      <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
            Daily Completion Score Trend
          </span>
          <span className="text-[10px] bg-[#93C572]/10 text-[#93C572] py-0.5 px-2 rounded-full border border-[#93C572]/20 font-mono font-bold">
            Avg: 87%
          </span>
        </div>
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyCompletionData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#93C572" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#93C572" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1e1e1e" strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#52525b" fontSize={10} fontClassName="font-mono" />
              <YAxis stroke="#52525b" fontSize={10} fontClassName="font-mono" domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="Tasks" stroke="#93C572" strokeWidth={2.5} fillOpacity={1} fill="url(#colorTasks)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Prayer & Quran Consistency Breakdown */}
      <div className="grid grid-cols-2 gap-3.5">
        
        {/* Niskaram consistency */}
        <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2">
          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
            Prayer Consistency %
          </span>
          <div className="h-28 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={prayerConsistencyData} margin={{ top: 0, right: 0, left: -32, bottom: 0 }}>
                <CartesianGrid stroke="#1e1e1e" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={8} />
                <YAxis stroke="#52525b" fontSize={8} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '9px' }}
                />
                <Bar dataKey="completed" fill="#93C572" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quran progress ratio */}
        <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2 items-center justify-center">
          <span className="text-[9px] font-mono text-zinc-550 uppercase tracking-wider text-center block w-full">
            Quran Monthly Goal Ratio
          </span>
          <div className="h-28 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={quranData}
                  cx="50%"
                  cy="50%"
                  innerRadius={28}
                  outerRadius={38}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {quranData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={QURAN_COLORS[index % QURAN_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs font-mono font-bold text-white leading-none">76%</span>
              <span className="text-[7px] text-zinc-650 font-mono mt-0.5">Recited</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Water Intake Track Graphs */}
      <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5">
        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider block mb-2">
          Water Intake Chart (Glasses)
        </span>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyCompletionData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid stroke="#1e1e1e" horizontal={true} vertical={false} />
              <XAxis dataKey="name" stroke="#52525b" fontSize={10} />
              <YAxis stroke="#52525b" fontSize={10} domain={[0, 20]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '11px' }}
              />
              <Bar dataKey="Water" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. Screen Time Limits Chart */}
      <div className="bg-zinc-950/40 p-4 rounded-2xl border border-white/5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
            Screen Time limits Analytics (Mins)
          </span>
          <span className="text-[10px] text-amber-400 font-mono flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-amber-400" /> Limit: 60 min each
          </span>
        </div>
        <div className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={screenTimeData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid stroke="#1e1e1e" strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#52525b" fontSize={10} />
              <YAxis stroke="#52525b" fontSize={10} domain={[0, 120]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '11px' }}
              />
              <Line type="monotone" dataKey="Instagram" stroke="#d946ef" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="YouTube" stroke="#ef4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Allowed" stroke="#a1a1aa" strokeWidth={1} strokeDasharray="4 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 5. Savings Accumulation reports widget */}
      <div className="bg-zinc-950/40 p-5 rounded-3xl border border-[#93C572]/10 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
            GPay Savings Accumulation
          </span>
          <span className="text-xs font-mono text-[#93C572] font-black">₹150 Daily Target</span>
        </div>

        <div className="flex items-center gap-3.5 bg-black p-3.5 rounded-xl border border-white/5">
          <div className="w-8 h-8 rounded-lg bg-[#93C572]/10 flex items-center justify-center border border-[#93C572]/20 shrink-0">
            <Zap className="w-4.5 h-4.5 text-[#93C572]" />
          </div>
          <div>
            <div className="text-[9px] font-mono text-gray-500 uppercase">Estimated Savings Progress</div>
            <div className="text-sm font-semibold text-white mt-0.5">₹12,450 Saved this Quarter</div>
          </div>
        </div>
      </div>

    </div>
  );
};
