import { useState, useEffect, useRef } from 'react';
import { getInitialTasks } from './utils/initialTasks';
import { Task, DayProgress } from './types';
import { PhoneFrame } from './components/PhoneFrame';
import { ActiveSimulationPanel } from './components/ActiveSimulationPanel';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { ScheduleView } from './components/ScheduleView';
import { TrackersView } from './components/TrackersView';
import { AnalyticsView } from './components/AnalyticsView';

import {
  Sparkles,
  ListTodo,
  Droplet,
  Compass,
  Coins,
  History,
  LayoutGrid,
  Bell,
  Volume2,
  X,
  Play
} from 'lucide-react';

export default function App() {
  // Storage keys
  const LOCAL_STORAGE_KEY_TASKS = 'dailyfit_tasks';
  const LOCAL_STORAGE_KEY_WATER = 'dailyfit_water';
  const LOCAL_STORAGE_KEY_SAVINGS = 'dailyfit_savings';
  const LOCAL_STORAGE_KEY_PRAYERS = 'dailyfit_prayers';
  const LOCAL_STORAGE_KEY_QURAN = 'dailyfit_quran';
  const LOCAL_STORAGE_KEY_ONBOARD = 'dailyfit_onboard';

  // State Variables
  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ONBOARD);
    return saved === 'true';
  });

  const [simulatedHour, setSimulatedHour] = useState<number>(5); // starts at 5:00 AM (near wakeup)
  const [simulatedMinute, setSimulatedMinute] = useState<number>(25);
  const [selectedDay, setSelectedDay] = useState<number>(3); // Default to Wednesday
  const [isSimulationAdvancing, setIsSimulationAdvancing] = useState<boolean>(false);

  // Core Trackers States
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_TASKS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return getInitialTasks(3); // Default to Wednesday
  });

  const [waterDrank, setWaterDrank] = useState<number>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_WATER);
    return saved ? Number(saved) : 0;
  });

  const [savingsDeposited, setSavingsDeposited] = useState<boolean>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_SAVINGS);
    return saved === 'true';
  });

  const [prayersCompleted, setPrayersCompleted] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PRAYERS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return { subahi: false, luhr: false, asar: false, marib: false, ishah: false };
  });

  const [quranCompleted, setQuranCompleted] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_QURAN);
    return saved === 'true';
  });

  // Active Tab inside iPhone frame
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'trackers' | 'analytics'>('dashboard');

  // Push Notifications HUD State
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [triggeredNotificationsLog, setTriggeredNotificationsLog] = useState<string[]>([]);
  const lastAlarmTriggeredRef = useRef<{ [key: string]: number }>({}); // tracks timestamp to avoid infinite alarms

  // Coaching suggs
  const [coachingText, setCoachingText] = useState<string>(
    "Hi Misnah! I'm your premium personal coach. Log your morning prayers and hydrate to begin daily metrics. Let's conquer Wednesday!"
  );
  const [isCoachingLoading, setIsCoachingLoading] = useState<boolean>(false);

  // Save progress to localStorage helper
  const handleSaveToStorage = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY_TASKS, JSON.stringify(tasks));
    localStorage.setItem(LOCAL_STORAGE_KEY_WATER, waterDrank.toString());
    localStorage.setItem(LOCAL_STORAGE_KEY_SAVINGS, savingsDeposited.toString());
    localStorage.setItem(LOCAL_STORAGE_KEY_PRAYERS, JSON.stringify(prayersCompleted));
    localStorage.setItem(LOCAL_STORAGE_KEY_QURAN, quranCompleted.toString());
    localStorage.setItem(LOCAL_STORAGE_KEY_ONBOARD, isOnboarded.toString());
  };

  useEffect(() => {
    handleSaveToStorage();
  }, [tasks, waterDrank, savingsDeposited, prayersCompleted, quranCompleted, isOnboarded]);

  // Adjust tasks lists when active simulation week-day shifts
  const handleWeekdayShift = (newDay: number) => {
    setSelectedDay(newDay);
    // Reload initial tasks for that specific weekday but keep completed status of existing matching ID items
    const updatedTasks = getInitialTasks(newDay).map(t => {
      const existing = tasks.find(ex => ex.id === t.id);
      return existing ? { ...t, completed: existing.completed, notes: existing.notes } : t;
    });
    setTasks(updatedTasks);
  };

  // Reset core data defaults
  const handleResetLife = () => {
    if (confirm("Are you sure you want to reset all simulated routine stats back to starting defaults?")) {
      localStorage.clear();
      setTasks(getInitialTasks(selectedDay));
      setWaterDrank(0);
      setSavingsDeposited(false);
      setPrayersCompleted({ subahi: false, luhr: false, asar: false, marib: false, ishah: false });
      setQuranCompleted(false);
      setActiveTab('dashboard');
      setTriggeredNotificationsLog([]);
      setCoachingText("Progress reset successfully! Let's build strong routines page-by-page, Misnah.");
    }
  };

  // Automated time advancing simulation loops (adds 1 minute every 800ms when play mode clicked)
  useEffect(() => {
    let timer: any;
    if (isSimulationAdvancing) {
      timer = setInterval(() => {
        setSimulatedMinute((prev) => {
          if (prev >= 59) {
            setSimulatedHour((h) => (h >= 23 ? 0 : h + 1));
            return 0;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(timer);
  }, [isSimulationAdvancing]);

  // Checklist Check/Uncheck handler
  const handleToggleTask = (taskId: string) => {
    const formatCompletedTime = () => {
      const h = simulatedHour;
      const m = simulatedMinute;
      const displayHour = h % 12 === 0 ? 12 : h % 12;
      const displayMinute = m < 10 ? `0${m}` : m;
      const ampm = h >= 12 ? 'PM' : 'AM';
      return `${displayHour}:${displayMinute} ${ampm}`;
    };

    setTasks(prev =>
      prev.map(t => {
        if (t.id === taskId) {
          const nextCompleted = !t.completed;
          const completedAtTime = nextCompleted ? formatCompletedTime() : undefined;
          
          // Connect associated trackers automatically to keep UI synchronous!
          if (nextCompleted) {
            if (t.id === 'm4') setPrayersCompleted(p => ({ ...p, subahi: true }));
            if (t.id === 'a3') setPrayersCompleted(p => ({ ...p, luhr: true }));
            if (t.id === 'a10') setPrayersCompleted(p => ({ ...p, asar: true }));
            if (t.id === 'e4') setPrayersCompleted(p => ({ ...p, marib: true }));
            if (t.id === 'ni1') setPrayersCompleted(p => ({ ...p, ishah: true }));
            if (t.id === 'ni4') setSavingsDeposited(true);
            if (t.id === 'm5' || t.id === 'e5') setQuranCompleted(true);
          }

          return {
            ...t,
            completed: nextCompleted,
            completedAt: completedAtTime,
            streak: nextCompleted ? t.streak + 1 : Math.max(0, t.streak - 1)
          };
        }
        return t;
      })
    );
  };

  const handleUpdateTaskNotes = (taskId: string, notes: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, notes } : t))
    );
  };

  // Micro Trackers direct action updates (automatically synchronizes matching checklist item values!)
  const handleUpdateWater = (amount: number) => {
    setWaterDrank(prev => {
      const nextVal = Math.max(0, Math.min(30, prev + amount));
      // auto check corresponding checklist drink water blocks
      if (nextVal >= 1) {
        setTasks(ts => ts.map(t => t.id === 'm3' ? { ...t, completed: true, completedAt: "Checked via widget" } : t));
      }
      if (nextVal >= 5) {
        setTasks(ts => ts.map(t => t.id === 'm12' ? { ...t, completed: true, completedAt: "Checked via widget" } : t));
      }
      if (nextVal >= 9) {
        setTasks(ts => ts.map(t => t.id === 'a6' ? { ...t, completed: true, completedAt: "Checked via widget" } : t));
      }
      if (nextVal >= 13) {
        setTasks(ts => ts.map(t => t.id === 'e2' ? { ...t, completed: true, completedAt: "Checked via widget" } : t));
      }
      if (nextVal >= 17) {
        setTasks(ts => ts.map(t => t.id === 'ni2' ? { ...t, completed: true, completedAt: "Checked via widget" } : t));
      }
      return nextVal;
    });
  };

  const handleTogglePrayer = (prayerName: 'subahi' | 'luhr' | 'asar' | 'marib' | 'ishah') => {
    setPrayersCompleted(prev => {
      const nextState = !prev[prayerName];
      // auto check core scheduled checklists
      let targetTaskId = "";
      if (prayerName === 'subahi') targetTaskId = 'm4';
      if (prayerName === 'luhr') targetTaskId = 'a3';
      if (prayerName === 'asar') targetTaskId = 'a10';
      if (prayerName === 'marib') targetTaskId = 'e4';
      if (prayerName === 'ishah') targetTaskId = 'ni1';

      if (targetTaskId) {
        setTasks(ts => ts.map(t => t.id === targetTaskId ? { ...t, completed: nextState, completedAt: "Checked via prayers" } : t));
      }
      return { ...prev, [prayerName]: nextState };
    });
  };

  const handleToggleSavings = () => {
    setSavingsDeposited(p => {
      const nextState = !p;
      // check associated task
      setTasks(ts => ts.map(t => t.id === 'ni4' ? { ...t, completed: nextState, completedAt: "Deposited via transaction" } : t));
      return nextState;
    });
  };

  const handleToggleQuranDaily = () => {
    setQuranCompleted(p => {
      const nextState = !p;
      // check matching quran recitation checklists
      setTasks(ts => ts.map(t => t.id === 'm5' || t.id === 'e5' ? { ...t, completed: nextState, completedAt: "Completed recitation" } : t));
      return nextState;
    });
  };

  // Smart Clock / Alarm alerts system
  // Check continuous status rules for simulated times
  useEffect(() => {
    tasks.forEach(task => {
      // If task is incomplete and simulated hour passed scheduled hour, trigger alarm
      const totalSimMins = simulatedHour * 60 + simulatedMinute;
      const totalTaskMins = task.hour * 60 + task.minute;

      if (!task.completed) {
        const timeElapsed = totalSimMins - totalTaskMins;
        
        // Trigger alert only once at precisely scheduled minute OR every 15 minutes repeat warnings
        if (timeElapsed >= 0 && timeElapsed % 15 === 0) {
          const triggerKey = `${task.id}-${timeElapsed}`;
          
          if (!lastAlarmTriggeredRef.current[triggerKey]) {
            lastAlarmTriggeredRef.current[triggerKey] = 1;
            
            // Build alarm warn message
            const warnText = `Routine Alert: "${task.name}" is scheduled for ${task.time}! Current simulated time: ${formatSimulatedTimeShort()}. Update task promptly!`;
            
            // Show alert inside iOS HUD
            setActiveNotification(warnText);
            setTriggeredNotificationsLog(prev => {
              if (prev.includes(task.name)) return prev;
              return [task.name, ...prev].slice(0, 5);
            });

            // Synthesize voice warning if supported
            if ('speechSynthesis' in window) {
              window.speechSynthesis.cancel();
              const voiceStr = `Misnah, clean discipline is required! You missed the task: ${task.name}. Remember, you can still complete this task, stay focused and continue your routine.`;
              const utterance = new SpeechSynthesisUtterance(voiceStr);
              utterance.pitch = 1.05;
              utterance.rate = 1.0;
              window.speechSynthesis.speak(utterance);
            }
          }
        }
      }
    });
  }, [simulatedHour, simulatedMinute, tasks]);

  const formatSimulatedTimeShort = () => {
    const ampm = simulatedHour >= 12 ? 'PM' : 'AM';
    const h = simulatedHour % 12 === 0 ? 12 : simulatedHour % 12;
    const m = simulatedMinute < 10 ? `0${simulatedMinute}` : simulatedMinute;
    return `${h}:${m} ${ampm}`;
  };

  const simulatedDaysEnum = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // DAILY ANALYSIS ENGINE SCORE CALCULATORS
  const calculateAnalysisEngineScores = (): DayProgress['scores'] => {
    // 1. Productivity Score: checks internship, learning, website, classes
    const prodTasks = tasks.filter(t => t.category === 'productivity');
    const completedProdCount = prodTasks.filter(t => t.completed).length;
    const productivity = prodTasks.length > 0 ? Math.round((completedProdCount / prodTasks.length) * 100) : 100;

    // 2. Discipline Score: completion percentage of ALL tasks
    const completedAllCount = tasks.filter(t => t.completed).length;
    const discipline = tasks.length > 0 ? Math.round((completedAllCount / tasks.length) * 100) : 100;

    // 3. Faith Score: prayers (5ISK) + quranCompleted
    const NisCount = Object.values(prayersCompleted).filter(Boolean).length;
    const quranFactor = quranCompleted ? 1 : 0;
    const faith = Math.round(((NisCount + quranFactor) / 6) * 100);

    // 4. Health Score: water intake (17 glass target is 50 points) + protein meals & sleep (50 points)
    const waterFactor = Math.min(1, waterDrank / 17) * 50;
    const healthTasks = tasks.filter(t => t.category === 'health');
    const compHealthTasks = healthTasks.filter(t => t.completed).length;
    const healthTasksFactor = healthTasks.length > 0 ? (compHealthTasks / healthTasks.length) * 50 : 50;
    const health = Math.round(waterFactor + healthTasksFactor);

    // 5. Family Score: helps mother, cleans house, clean kitchen, calls father
    const familyTasks = tasks.filter(t => t.category === 'family');
    const completedFamilyCount = familyTasks.filter(t => t.completed).length;
    const family = familyTasks.length > 0 ? Math.round((completedFamilyCount / familyTasks.length) * 100) : 100;

    // 6. Savings Score: deposited ₹150 sets savings score to 100, otherwise 0
    const savings = savingsDeposited ? 100 : 0;

    // 7. Overall weighted Score
    const overall = Math.round(
      (productivity * 0.2) +
      (discipline * 0.2) +
      (faith * 0.2) +
      (health * 0.15) +
      (family * 0.15) +
      (savings * 0.1)
    );

    return { productivity, discipline, faith, health, family, savings, overall };
  };

  const calculatedScores = calculateAnalysisEngineScores();

  const getQuranSurahForDay = (dayIdx: number) => {
    const quranShedule = [
      "Surath Luqman", // Saturday
      "Ar Rahman", // Sunday
      "Surath Thabaraka", // Monday
      "Surath Vakiya", // Tuesday
      "Surath Sajadha", // Wednesday
      "Yaseen", // Thursday
      "Al Kahf" // Friday
    ];
    const quranIndexMap = [1, 2, 3, 4, 5, 6, 0];
    return quranShedule[quranIndexMap[dayIdx] ?? 4];
  };

  const progressState: DayProgress = {
    date: `2026-06-18 (${simulatedDaysEnum[selectedDay]})`,
    tasks,
    waterDrank,
    savingsDeposited,
    prayersCompleted,
    quranCompleted: {
      daily: quranCompleted,
      surahName: getQuranSurahForDay(selectedDay),
    },
    screenTimeMinutes: {
      instagram: 30, // simulated
      youtube: 30, // simulated
    },
    scores: calculatedScores,
    isApproved: tasks.filter(t => t.isMandatory).every(t => t.completed),
  };

  // Daily Analysis Engine Coaching suggestion call
  const triggerCoachingCall = async () => {
    setIsCoachingLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress: progressState }),
      });
      const data = await response.json();
      if (data.coachFeedback) {
        setCoachingText(data.coachFeedback);
      } else {
        setCoachingText(
          `Excellent drive, Misnah! Currently, you score: Discipline ${calculatedScores.discipline}%, Faith ${calculatedScores.faith}%, Savings ${calculatedScores.savings}%. Stay focused on drinking remaining glasses of water and keep active.`
        );
      }
    } catch (err) {
      setCoachingText(
        `Hi Misnah, offline fallback analysis says: Your overall score is ${calculatedScores.overall}%. You drank ${waterDrank}/17 glasses of water and completed ${tasks.filter(t => t.completed).length}/${tasks.length} tasks! Keep pushing!`
      );
    } finally {
      setIsCoachingLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#040604] py-6 flex flex-col items-center">
      
      {/* Absolute Dynamic Slide Notifications Box */}
      {activeNotification && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 max-w-sm w-[90%] bg-zinc-950/95 border-2 border-red-500/40 p-4 rounded-2xl flex gap-3 shadow-2xl z-50 transform hover:scale-[1.02] transition pointer-events-auto select-none backdrop-blur-xl">
          <div className="w-9 h-9 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 text-red-400 shrink-0">
            <Bell className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono text-red-400 font-extrabold uppercase">Alarm System Alert</span>
              <button
                onClick={() => setActiveNotification(null)}
                className="text-zinc-650 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-gray-200 mt-1 font-sans font-medium">{activeNotification}</p>
          </div>
        </div>
      )}

      {/* Main smartphone representation wrapper */}
      <PhoneFrame
        simulatedTime={formatSimulatedTimeShort()}
        simulatedDay={`Thursday (Simulated)`}
        onResetData={handleResetLife}
        onSaveProgress={handleSaveToStorage}
      >
        {!isOnboarded ? (
          <Onboarding onStart={() => setIsOnboarded(true)} />
        ) : (
          <div className="flex-1 flex flex-col h-full bg-black relative">
            
            {/* iOS Smart App Top Header bar (Tab state titles toggle) */}
            <header className="sticky top-0 bg-black/90 py-3.5 px-5 border-b border-white/5 z-20 flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#93C572]" />
                <span className="text-xs font-mono font-black uppercase text-[#93C572] tracking-[0.2em]">
                  Daily Fit
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-600 bg-white/5 py-1 px-2.5 rounded-full select-none">
                Misnah's Device
              </span>
            </header>

            {/* Simulated UI container window */}
            <div className="flex-1 h-[600px] overflow-y-auto overflow-x-hidden relative">
              {activeTab === 'dashboard' && (
                <Dashboard
                  progress={progressState}
                  onRefreshCoaching={triggerCoachingCall}
                  coachingMessage={coachingText}
                  isCoachingLoading={isCoachingLoading}
                />
              )}

              {activeTab === 'schedule' && (
                <ScheduleView
                  tasks={tasks}
                  onToggleTask={handleToggleTask}
                  onUpdateTaskNotes={handleUpdateTaskNotes}
                  currentSimulatedHour={simulatedHour}
                  currentSimulatedMinute={simulatedMinute}
                />
              )}

              {activeTab === 'trackers' && (
                <TrackersView
                  progress={progressState}
                  onUpdateWater={handleUpdateWater}
                  onTogglePrayer={handleTogglePrayer}
                  onToggleSavings={handleToggleSavings}
                  onToggleQuranDaily={handleToggleQuranDaily}
                />
              )}

              {activeTab === 'analytics' && (
                <AnalyticsView />
              )}
            </div>

            {/* Smart iOS Floating Navigation bar at the bottom */}
            <nav className="sticky bottom-0 bg-zinc-950/95 border-t border-white/5 backdrop-blur-xl flex justify-around py-3.5 px-4 rounded-t-3xl z-20">
              <button
                id="tab-dashboard"
                onClick={() => setActiveTab('dashboard')}
                className={`flex flex-col items-center gap-1 transition ${
                  activeTab === 'dashboard' ? 'text-[#93C572]' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <LayoutGrid className="w-5 h-5 shrink-0" />
                <span className="text-[9px] font-sans font-semibold tracking-tight">Overview</span>
              </button>

              <button
                id="tab-schedule"
                onClick={() => setActiveTab('schedule')}
                className={`flex flex-col items-center gap-1 transition ${
                  activeTab === 'schedule' ? 'text-[#93C572]' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <ListTodo className="w-5 h-5 shrink-0" />
                <span className="text-[9px] font-sans font-semibold tracking-tight">Routines</span>
              </button>

              <button
                id="tab-trackers"
                onClick={() => setActiveTab('trackers')}
                className={`flex flex-col items-center gap-1 transition ${
                  activeTab === 'trackers' ? 'text-[#93C572]' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <Droplet className="w-5 h-5 shrink-0" />
                <span className="text-[9px] font-sans font-semibold tracking-tight">Trackers</span>
              </button>

              <button
                id="tab-analytics"
                onClick={() => setActiveTab('analytics')}
                className={`flex flex-col items-center gap-1 transition ${
                  activeTab === 'analytics' ? 'text-[#93C572]' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <History className="w-5 h-5 shrink-0" />
                <span className="text-[9px] font-sans font-semibold tracking-tight">Analytics</span>
              </button>
            </nav>

          </div>
        )}
      </PhoneFrame>

      {/* Simulator Control Cockpit for Interactive testing */}
      {isOnboarded && (
        <ActiveSimulationPanel
          currentHour={simulatedHour}
          currentMinute={simulatedMinute}
          selectedDay={selectedDay}
          isLiveTime={isSimulationAdvancing}
          onHourChange={setSimulatedHour}
          onMinuteChange={setSimulatedMinute}
          onDayChange={handleWeekdayShift}
          onToggleTimeMode={() => setIsSimulationAdvancing(p => !p)}
          triggeredNotifications={triggeredNotificationsLog}
        />
      )}

    </div>
  );
}
