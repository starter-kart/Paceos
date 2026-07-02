import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Loader2, Send } from 'lucide-react';
import { DaySchedule } from '../types';

interface AIPlannerInputProps {
  onScheduleGenerated: (schedule: DaySchedule[]) => void;
}

export function AIPlannerInput({ onScheduleGenerated }: AIPlannerInputProps) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/schedule/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scheduleText: input }),
      });

      if (!res.ok) {
        throw new Error('Failed to generate schedule');
      }

      const data = await res.json();
      
      // Transform AI JSON to our format
      // Note: In production we'd strongly validate this.
      const formattedSchedules: DaySchedule[] = [];
      
      // Simple wrapper to ensure we emit DaySchedule[]
      if (Array.isArray(data)) {
        // Assume array of days
        formattedSchedules.push(...data.map(transformDay));
      } else if (data.days) {
        formattedSchedules.push(...data.days.map(transformDay));
      } else {
        formattedSchedules.push(transformDay(data));
      }
      
      onScheduleGenerated(formattedSchedules);
      setInput('');
    } catch (err) {
      console.error(err);
      setError('Failed to analyze schedule. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card p-1">
      <form onSubmit={handleSubmit} className="relative bg-pace-900/50 rounded-xl overflow-hidden focus-within:ring-1 focus-within:ring-brand-500 transition-all">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your weekly fast bowling routine here... (e.g. Monday: 5:30 AM Gym, Wall sits, Plank...)"
          className="w-full h-32 bg-transparent text-gray-200 placeholder:text-gray-600 p-4 resize-none outline-none focus:outline-none"
          disabled={isLoading}
        />
        <div className="absolute bottom-3 right-3 flex items-center gap-3">
          {error && <span className="text-red-400 text-xs">{error}</span>}
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-brand-900 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Plan
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

// Helper to map AI output to strictly typed format
function transformDay(aiData: any): DaySchedule {
  return {
    day: aiData.day || 'Today',
    date: new Date().toISOString(),
    tasks: (aiData.tasks || aiData.schedule || []).map((t: any, i: number) => ({
      id: Math.random().toString(36).substr(2, 9),
      time: t.time || '12:00 PM',
      name: t.task || t.name || 'Activity',
      durationMinutes: parseInt(t.duration) || 60,
      category: validateCategory(t.category),
      completed: false,
      xpReward: getReward(validateCategory(t.category)),
      tacticalGoals: t.tactical_goals || t.tacticalGoals || [],
      subtasks: (t.subtasks || t.workout || t.exercises || []).map((s: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: typeof s === 'string' ? s : (s.name || s.exercise || 'Exercise'),
        completed: false,
        sets: s.sets ? parseInt(s.sets) : undefined,
        reps: s.reps ? parseInt(s.reps) : undefined,
      })),
    })),
  };
}

function validateCategory(cat: string): any {
  const c = String(cat).toLowerCase();
  const valid = ['workout', 'cricket', 'study', 'prayer', 'sleep', 'recovery', 'meals'];
  if (valid.includes(c)) return c;
  if (c.includes('bowl') || c.includes('practice')) return 'cricket';
  if (c.includes('gym') || c.includes('lift')) return 'workout';
  return 'recovery';
}

function getReward(cat: string) {
  const rates: any = {
    prayer: 20, workout: 80, cricket: 120, study: 50, sleep: 40, recovery: 25, meals: 15
  };
  return rates[cat] || 20;
}
