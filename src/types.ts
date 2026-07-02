export type ActivityCategory = 'workout' | 'cricket' | 'study' | 'prayer' | 'sleep' | 'recovery' | 'meals';

export interface Subtask {
  id: string;
  name: string;
  completed: boolean;
  sets?: number;
  reps?: number;
}

export interface Task {
  id: string;
  time: string; // e.g., "05:30 AM"
  name: string;
  durationMinutes: number;
  category: ActivityCategory;
  subtasks: Subtask[];
  completed: boolean;
  xpReward: number;
  tacticalGoals?: string[];
}

export interface DaySchedule {
  day: string; // e.g., "Monday"
  date: string; // ISO date string
  tasks: Task[];
}

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  rank: string;
  completedTasksToday: number;
  totalTasksToday: number;
  practiceHours: number;
  bowlingHours: number;
}

export const XP_RATES: Record<ActivityCategory, number> = {
  prayer: 20,
  workout: 80,
  cricket: 120,
  study: 50,
  sleep: 40,
  recovery: 25,
  meals: 15,
};

export function calculateLevel(xp: number): { level: number; title: string; progress: number } {
  const levels = [
    { threshold: 0, title: 'Rookie' },
    { threshold: 1000, title: 'Club Bowler' },
    { threshold: 3000, title: 'Strike Bowler' },
    { threshold: 6000, title: 'Pace Machine' },
    { threshold: 10000, title: 'District Player' },
    { threshold: 15000, title: 'State Player' },
    { threshold: 25000, title: 'Elite Fast Bowler' },
    { threshold: 50000, title: 'Future Professional' },
  ];

  let currentLevelIdx = 0;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].threshold) {
      currentLevelIdx = i;
    } else {
      break;
    }
  }

  const currentLevel = levels[currentLevelIdx];
  const nextLevel = levels[Math.min(currentLevelIdx + 1, levels.length - 1)];
  
  let progress = 100;
  if (currentLevelIdx < levels.length - 1) {
    const range = nextLevel.threshold - currentLevel.threshold;
    const earnedInLevel = xp - currentLevel.threshold;
    progress = Math.floor((earnedInLevel / range) * 100);
  }

  // Level number mapping based on spec: 1, 5, 10, 15, 20, 30, 40, 50
  const levelNumbers = [1, 5, 10, 15, 20, 30, 40, 50];
  
  return {
    level: levelNumbers[currentLevelIdx],
    title: currentLevel.title,
    progress,
  };
}
