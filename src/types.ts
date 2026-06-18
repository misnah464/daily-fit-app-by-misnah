export interface Task {
  id: string;
  name: string;
  time: string; // e.g. "5:30 AM" or "9:00 AM - 9:50 AM"
  hour: number; // 24-hour hour integer for alarm trigger
  minute: number; // 24-hour minute integer for alarm trigger
  completed: boolean;
  completedAt?: string;
  notes?: string;
  streak: number;
  section: 'morning' | 'nap' | 'afternoon' | 'evening' | 'learning' | 'night';
  category: 'faith' | 'health' | 'family' | 'savings' | 'productivity' | 'general';
  isMandatory: boolean;
  repeatRemindedCount?: number;
}

export interface DayProgress {
  date: string; // YYYY-MM-DD
  tasks: Task[];
  waterDrank: number; // glasses (goal: 17)
  savingsDeposited: boolean; // ₹150 GPay savings
  prayersCompleted: {
    subahi: boolean;
    luhr: boolean;
    asar: boolean;
    marib: boolean;
    ishah: boolean;
  };
  quranCompleted: {
    daily: boolean;
    surahName: string;
  };
  screenTimeMinutes: {
    instagram: number;
    youtube: number;
  };
  scores: {
    productivity: number;
    discipline: number;
    faith: number;
    health: number;
    family: number;
    savings: number;
    overall: number;
  };
  isApproved: boolean;
}

export interface WeeklyData {
  dayName: string;
  completionRate: number;
  waterIntake: number;
  savings: number;
  prayersCount: number;
  quranCount: number;
  screenTime: number;
}
