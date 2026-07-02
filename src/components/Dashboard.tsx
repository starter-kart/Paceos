import React from 'react';
import { Flame, Trophy, Target, Zap, Clock, TrendingUp } from 'lucide-react';
import { UserStats, calculateLevel } from '../types';

interface DashboardProps {
  stats: UserStats;
}

export function Dashboard({ stats }: DashboardProps) {
  const { level, title, progress } = calculateLevel(stats.xp);
  const completionRate = stats.totalTasksToday > 0 ? Math.round((stats.completedTasksToday / stats.totalTasksToday) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Level & XP */}
      <div className="glass-card p-5 flex flex-col gap-3 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">Current Level</p>
            <h3 className="text-2xl font-display font-bold mt-1 text-white">{level} <span className="text-sm font-normal text-gray-400">({title})</span></h3>
          </div>
          <div className="p-2 bg-brand-500/20 rounded-lg text-brand-500">
            <Trophy className="w-5 h-5" />
          </div>
        </div>
        
        <div className="mt-auto pt-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-brand-500 font-mono font-medium">{stats.xp} XP</span>
            <span className="text-gray-400">{progress}% to next</span>
          </div>
          <div className="h-1.5 bg-pace-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-brand-500 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Streak */}
      <div className="glass-card p-5 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">Active Streak</p>
            <h3 className="text-2xl font-display font-bold mt-1">{stats.streak} <span className="text-lg font-normal text-gray-400">Days</span></h3>
          </div>
          <div className="p-2 bg-orange-500/20 rounded-lg text-orange-500">
            <Flame className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-auto pt-4 flex gap-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <div 
              key={i} 
              className={`flex-1 h-1.5 rounded-full ${i < stats.streak % 7 || stats.streak >= 7 ? 'bg-orange-500' : 'bg-pace-700'}`}
            />
          ))}
        </div>
      </div>

      {/* Today's Progress */}
      <div className="glass-card p-5 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">Today's Progress</p>
            <h3 className="text-2xl font-display font-bold mt-1">{completionRate}%</h3>
          </div>
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <Target className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between text-sm">
          <span className="text-gray-400">{stats.completedTasksToday} of {stats.totalTasksToday} tasks</span>
          <span className="text-blue-400 font-medium">{stats.totalTasksToday - stats.completedTasksToday} remaining</span>
        </div>
      </div>

      {/* Hours */}
      <div className="glass-card p-5 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">Total Practice</p>
            <h3 className="text-2xl font-display font-bold mt-1">{stats.practiceHours} <span className="text-lg font-normal text-gray-400">hrs</span></h3>
          </div>
          <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between text-sm">
          <span className="text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3"/> Bowling: {stats.bowlingHours}h</span>
          <span className="text-purple-400 font-medium">Top 5%</span>
        </div>
      </div>
    </div>
  );
}
