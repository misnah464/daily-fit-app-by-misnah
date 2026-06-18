import { Task } from '../types';

export const getInitialTasks = (dayOfWeek: number = 3): Task[] => {
  // dayOfWeek: 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const quranShedule = [
    "Surath Luqman", // Saturday
    "Ar Rahman", // Sunday
    "Surath Thabaraka", // Monday
    "Surath Vakiya", // Tuesday
    "Surath Sajadha", // Wednesday
    "Yaseen", // Thursday
    "Al Kahf" // Friday
  ];

  // Map JS day [0..6] to our quran schedule (which is Monday-Sunday based)
  // 0: Sunday -> Ar Rahman (index 1)
  // 1: Monday -> Surath Thabaraka (index 2)
  // 2: Tuesday -> Surath Vakiya (index 3)
  // 3: Wednesday -> Surath Sajadha (index 4)
  // 4: Thursday -> Yaseen (index 5)
  // 5: Friday -> Al Kahf (index 6)
  // 6: Saturday -> Surath Luqman (index 0)
  const quranIndexMap = [1, 2, 3, 4, 5, 6, 0];
  const activeSurah = quranShedule[quranIndexMap[dayOfWeek] ?? 4];

  const tasks: Task[] = [
    // MORNING ROUTINE
    {
      id: "m1",
      name: "Wake Up",
      time: "5:30 AM",
      hour: 5,
      minute: 30,
      completed: false,
      streak: 5,
      section: "morning",
      category: "health",
      isMandatory: true,
      notes: "Rise and shine for a disciplined day!"
    },
    {
      id: "m2",
      name: "Brush Teeth",
      time: "5:35 AM",
      hour: 5,
      minute: 35,
      completed: false,
      streak: 9,
      section: "morning",
      category: "health",
      isMandatory: false,
      notes: "Clean and fresh breath"
    },
    {
      id: "m3",
      name: "Drink 1 Glass Water",
      time: "5:40 AM",
      hour: 5,
      minute: 40,
      completed: false,
      streak: 11,
      section: "morning",
      category: "health",
      isMandatory: true,
      notes: "First hydration kick"
    },
    {
      id: "m4",
      name: "Subahi Niskaram",
      time: "5:45 AM",
      hour: 5,
      minute: 45,
      completed: false,
      streak: 15,
      section: "morning",
      category: "faith",
      isMandatory: true,
      notes: "Start the day with prayers."
    },
    {
      id: "m5",
      name: `Quran Recitation - ${activeSurah}`,
      time: "6:00 AM",
      hour: 6,
      minute: 0,
      completed: false,
      streak: 8,
      section: "morning",
      category: "faith",
      isMandatory: true,
      notes: `Weekly Recitation Schedule: ${activeSurah} for today`
    },
    {
      id: "m6",
      name: "Take A Fresh",
      time: "6:30 AM",
      hour: 6,
      minute: 30,
      completed: false,
      streak: 12,
      section: "morning",
      category: "health",
      isMandatory: false,
      notes: "Refreshing quick restart"
    },
    {
      id: "m7",
      name: "Check Emails",
      time: "6:45 AM",
      hour: 6,
      minute: 45,
      completed: false,
      streak: 4,
      section: "morning",
      category: "productivity",
      isMandatory: false,
      notes: "Inbox zero goals"
    },
    {
      id: "m8",
      name: "Mark Attendance in Unified Mentor Internship",
      time: "7:00 AM",
      hour: 7,
      minute: 0,
      completed: false,
      streak: 19,
      section: "morning",
      category: "productivity",
      isMandatory: true,
      notes: "Essential internship requirement!"
    },
    {
      id: "m9",
      name: "Check Domain & Website",
      time: "7:10 AM",
      hour: 7,
      minute: 10,
      completed: false,
      streak: 10,
      section: "morning",
      category: "productivity",
      isMandatory: false,
      notes: "Check logs and speed metrics"
    },
    {
      id: "m10",
      name: "Mobile Usage (Instagram & YouTube - 30 mins each)",
      time: "7:30 AM - 8:30 AM",
      hour: 7,
      minute: 30,
      completed: false,
      streak: 20,
      section: "morning",
      category: "general",
      isMandatory: false,
      notes: "Leisure content consumption"
    },
    {
      id: "m11",
      name: "Protein Shake Breakfast",
      time: "8:30 AM",
      hour: 8,
      minute: 30,
      completed: false,
      streak: 14,
      section: "morning",
      category: "health",
      isMandatory: true,
      notes: "Fuel for muscle and energy"
    },
    {
      id: "m12",
      name: "Drink 4 Glasses Water",
      time: "8:45 AM",
      hour: 8,
      minute: 45,
      completed: false,
      streak: 15,
      section: "morning",
      category: "health",
      isMandatory: true,
      notes: "Hydration check blocks"
    },
    {
      id: "m13",
      name: "Internship Work / Website Management / Learning",
      time: "9:00 AM - 9:50 AM",
      hour: 9,
      minute: 0,
      completed: false,
      streak: 6,
      section: "morning",
      category: "productivity",
      isMandatory: true,
      notes: "Core development/study focus"
    },

    // NAP TIME
    {
      id: "n1",
      name: "Take Morning Nap",
      time: "10:00 AM - 12:00 PM",
      hour: 10,
      minute: 0,
      completed: false,
      streak: 22,
      section: "nap",
      category: "health",
      isMandatory: false,
      notes: "Rest and recovery cycle"
    },

    // AFTERNOON ROUTINE
    {
      id: "a1",
      name: "Wake Up (Afternoon)",
      time: "12:00 PM",
      hour: 12,
      minute: 0,
      completed: false,
      streak: 7,
      section: "afternoon",
      category: "health",
      isMandatory: true,
      notes: "Refresh after a productive rest"
    },
    {
      id: "a2",
      name: "Take Bath",
      time: "12:10 PM",
      hour: 12,
      minute: 10,
      completed: false,
      streak: 11,
      section: "afternoon",
      category: "health",
      isMandatory: false,
      notes: "Fresh bath feel"
    },
    {
      id: "a3",
      name: "Luhr Niskaram",
      time: "12:30 PM",
      hour: 12,
      minute: 30,
      completed: false,
      streak: 14,
      section: "afternoon",
      category: "faith",
      isMandatory: true,
      notes: "Noon prayers"
    },
    {
      id: "a4",
      name: "Prepare Lunch (Rice + Upperi)",
      time: "12:45 PM",
      hour: 12,
      minute: 45,
      completed: false,
      streak: 5,
      section: "afternoon",
      category: "family",
      isMandatory: true,
      notes: "Healthy nutritious food"
    },
    {
      id: "a5",
      name: "Eat Lunch Properly",
      time: "1:30 PM",
      hour: 13,
      minute: 30,
      completed: false,
      streak: 9,
      section: "afternoon",
      category: "health",
      isMandatory: true,
      notes: "Chew slowly, enjoy meal"
    },
    {
      id: "a6",
      name: "Drink 4 Glasses Water",
      time: "2:00 PM",
      hour: 14,
      minute: 0,
      completed: false,
      streak: 12,
      section: "afternoon",
      category: "health",
      isMandatory: true,
      notes: "Hydrate after meal block"
    },
    {
      id: "a7",
      name: "Mobile Usage (Instagram + YouTube limit)",
      time: "2:15 PM - 3:15 PM",
      hour: 14,
      minute: 15,
      completed: false,
      streak: 15,
      section: "afternoon",
      category: "general",
      isMandatory: false,
      notes: "Leisure checking"
    },
    {
      id: "a8",
      name: "Call Father",
      time: "3:20 PM",
      hour: 15,
      minute: 20,
      completed: false,
      streak: 21,
      section: "afternoon",
      category: "family",
      isMandatory: true,
      notes: "Inquire about father's day"
    },
    {
      id: "a9",
      name: "Spend Quality Time with Mother",
      time: "3:40 PM",
      hour: 15,
      minute: 40,
      completed: false,
      streak: 28,
      section: "afternoon",
      category: "family",
      isMandatory: true,
      notes: "Connect and assist mother"
    },
    {
      id: "a10",
      name: "Asar Niskaram",
      time: "4:00 PM",
      hour: 16,
      minute: 0,
      completed: false,
      streak: 17,
      section: "afternoon",
      category: "faith",
      isMandatory: true,
      notes: "Afternoon prayers"
    },
    {
      id: "a11",
      name: "Rest in Konayil",
      time: "4:15 PM",
      hour: 16,
      minute: 15,
      completed: false,
      streak: 9,
      section: "afternoon",
      category: "general",
      isMandatory: false,
      notes: "Comfort spot relaxation"
    },
    {
      id: "a12",
      name: "Clean House Completely",
      time: "5:00 PM",
      hour: 17,
      minute: 0,
      completed: false,
      streak: 8,
      section: "afternoon",
      category: "family",
      isMandatory: true,
      notes: "Help keep the home spotlessly clean"
    },
    {
      id: "a13",
      name: "Clean Kitchen",
      time: "5:45 PM",
      hour: 17,
      minute: 45,
      completed: false,
      streak: 7,
      section: "afternoon",
      category: "family",
      isMandatory: true,
      notes: "Clean up before sunset"
    },

    // EVENING ROUTINE
    {
      id: "e1",
      name: "Spend Time in Courtyard",
      time: "6:00 PM",
      hour: 18,
      minute: 0,
      completed: false,
      streak: 5,
      section: "evening",
      category: "general",
      isMandatory: false,
      notes: "Breathe fresh air"
    },
    {
      id: "e2",
      name: "Drink 4 Glasses Water",
      time: "6:30 PM",
      hour: 18,
      minute: 30,
      completed: false,
      streak: 13,
      section: "evening",
      category: "health",
      isMandatory: true,
      notes: "Hydration segment"
    },
    {
      id: "e3",
      name: "Close Windows",
      time: "6:45 PM",
      hour: 18,
      minute: 45,
      completed: false,
      streak: 19,
      section: "evening",
      category: "family",
      isMandatory: true,
      notes: "Secure windows before dusk"
    },
    {
      id: "e4",
      name: "Marib Niskaram",
      time: "7:00 PM",
      hour: 19,
      minute: 0,
      completed: false,
      streak: 16,
      section: "evening",
      category: "faith",
      isMandatory: true,
      notes: "Sunset prayers"
    },
    {
      id: "e5",
      name: "Quran Recitation (Evening Session)",
      time: "7:10 PM",
      hour: 19,
      minute: 10,
      completed: false,
      streak: 10,
      section: "evening",
      category: "faith",
      isMandatory: true,
      notes: "Spiritual reflection"
    },
    {
      id: "e6",
      name: "Take A Fresh",
      time: "7:20 PM",
      hour: 19,
      minute: 20,
      completed: false,
      streak: 8,
      section: "evening",
      category: "health",
      isMandatory: false,
      notes: "Evening refresh"
    },
    {
      id: "e7",
      name: "Protein Shake Dinner",
      time: "7:25 PM",
      hour: 19,
      minute: 25,
      completed: false,
      streak: 12,
      section: "evening",
      category: "health",
      isMandatory: true,
      notes: "Dinner nutrition"
    },

    // LEARNING ROUTINE (Monday-Friday only)
    {
      id: "l1",
      name: "Skillmount Online Class",
      time: "7:30 PM - 9:00 PM",
      hour: 19,
      minute: 30,
      completed: false,
      streak: 11,
      section: "learning",
      category: "productivity",
      isMandatory: (dayOfWeek >= 1 && dayOfWeek <= 5), // Monday to Friday
      notes: "Study session. Remember, active only Mon-Fri!"
    },

    // NIGHT ROUTINE
    {
      id: "ni1",
      name: "Ishah Niskaram",
      time: "9:00 PM",
      hour: 21,
      minute: 0,
      completed: false,
      streak: 22,
      section: "night",
      category: "faith",
      isMandatory: true,
      notes: "Night prayer"
    },
    {
      id: "ni2",
      name: "Drink 4 Glasses Water",
      time: "9:15 PM",
      hour: 21,
      minute: 15,
      completed: false,
      streak: 14,
      section: "night",
      category: "health",
      isMandatory: true,
      notes: "Final hydration session before bed"
    },
    {
      id: "ni3",
      name: "Instagram & Leisure",
      time: "9:30 PM - 10:00 PM",
      hour: 21,
      minute: 30,
      completed: false,
      streak: 18,
      section: "night",
      category: "general",
      isMandatory: false,
      notes: "Brief screen leisure session"
    },
    {
      id: "ni4",
      name: "Deposit ₹150 into GPay Savings",
      time: "10:00 PM",
      hour: 22,
      minute: 0,
      completed: false,
      streak: 30,
      section: "night",
      category: "savings",
      isMandatory: true,
      notes: "Maintain daily savings discipline"
    },
    {
      id: "ni5",
      name: "Daily Reflection",
      time: "10:10 PM",
      hour: 22,
      minute: 10,
      completed: false,
      streak: 15,
      section: "night",
      category: "general",
      isMandatory: false,
      notes: "Write down wins & thoughts"
    },
    {
      id: "ni6",
      name: "Prepare For Sleep",
      time: "10:30 PM",
      hour: 22,
      minute: 30,
      completed: false,
      streak: 12,
      section: "night",
      category: "health",
      isMandatory: false,
      notes: "Disconnect screen, wind down"
    },
    {
      id: "ni7",
      name: "Sleep",
      time: "11:00 PM",
      hour: 23,
      minute: 0,
      completed: false,
      streak: 20,
      section: "night",
      category: "health",
      isMandatory: true,
      notes: "Deep rest cycle"
    }
  ];

  return tasks;
};
