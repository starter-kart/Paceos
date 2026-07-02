import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Clock, Activity, BookOpen, Moon, Coffee, HeartPulse, Zap, Target } from 'lucide-react';
import { Task, Subtask, ActivityCategory } from '../types';

interface DailyPlannerProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

const categoryIcons: Record<ActivityCategory, React.ElementType> = {
  workout: Activity,
  cricket: Zap,
  study: BookOpen,
  prayer: HeartPulse,
  sleep: Moon,
  recovery: Coffee,
  meals: Coffee,
};

const categoryColors: Record<ActivityCategory, string> = {
  workout: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  cricket: 'text-brand-500 bg-brand-500/10 border-brand-500/20',
  study: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  prayer: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  sleep: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20',
  recovery: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  meals: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
};

export function DailyPlanner({ tasks, onToggleTask, onToggleSubtask }: DailyPlannerProps) {
  return (
    <div className="flex flex-col gap-4 relative">
      {/* Timeline line */}
      <div className="absolute left-6 top-4 bottom-4 w-px bg-glass-border hidden sm:block" />

      <AnimatePresence>
        {tasks.map((task, idx) => {
          const Icon = categoryIcons[task.category] || Activity;
          const colorClass = categoryColors[task.category] || categoryColors.workout;
          const isDone = task.completed;

          return (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-panel p-4 flex gap-4 sm:gap-6 relative transition-all duration-300 ${
                isDone ? 'opacity-50 grayscale hover:grayscale-0' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="hidden sm:flex flex-col items-center mt-1 z-10">
                <div className={`w-4 h-4 rounded-full border-2 ${isDone ? 'bg-brand-500 border-brand-500' : 'bg-pace-800 border-gray-600'}`} />
              </div>

              <div className="flex-1 flex flex-col sm:flex-row gap-4 sm:gap-6 w-full">
                {/* Time & Info */}
                <div className="w-full sm:w-28 shrink-0 flex flex-row sm:flex-col justify-between sm:justify-start items-center sm:items-start gap-2">
                  <span className="font-mono text-sm font-medium text-gray-300">{task.time}</span>
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium capitalize ${colorClass}`}>
                    <Icon className="w-3.5 h-3.5" />
                    {task.category}
                  </div>
                  <span className="text-xs text-gray-500 flex items-center gap-1 sm:mt-2">
                    <Clock className="w-3 h-3" /> {task.durationMinutes}m
                  </span>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col gap-3">
                  <div className="flex justify-between items-start gap-4">
                    <h4 className={`text-lg font-display font-medium ${isDone ? 'line-through text-gray-500' : 'text-white'}`}>
                      {task.name}
                    </h4>
                    <button 
                      onClick={() => onToggleTask(task.id)}
                      className="text-gray-400 hover:text-brand-500 transition-colors shrink-0"
                    >
                      {isDone ? <CheckCircle2 className="w-6 h-6 text-brand-500" /> : <Circle className="w-6 h-6" />}
                    </button>
                  </div>

                  {/* Tactical Goals */}
                  {task.tacticalGoals && task.tacticalGoals.length > 0 && !isDone && (
                    <div className="bg-pace-900/50 rounded-lg p-3 border border-glass-border">
                      <p className="text-xs text-brand-500 font-medium uppercase tracking-wider mb-2">Tactical Focus</p>
                      <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                        {task.tacticalGoals.map((goal, i) => <li key={i}>{goal}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Subtasks (Sets/Reps/Exercises) */}
                  {task.subtasks.length > 0 && !isDone && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                      {task.subtasks.map(sub => (
                        <button
                          key={sub.id}
                          onClick={() => onToggleSubtask(task.id, sub.id)}
                          className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                            sub.completed 
                              ? 'bg-brand-500/10 border-brand-500/30 text-gray-400' 
                              : 'bg-pace-700/50 border-glass-border hover:bg-pace-700 text-gray-200'
                          }`}
                        >
                          {sub.completed ? (
                            <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-gray-500 shrink-0" />
                          )}
                          <div className="flex-1 flex justify-between items-center text-sm">
                            <span className={sub.completed ? 'line-through' : ''}>{sub.name}</span>
                            {(sub.sets || sub.reps) && (
                              <span className="font-mono text-xs text-gray-500 bg-pace-800 px-1.5 py-0.5 rounded">
                                {sub.sets && `${sub.sets}s`} {sub.reps && `${sub.reps}r`}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Reward Badge */}
                  {isDone && (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center self-start gap-1 px-3 py-1 bg-brand-500/20 text-brand-500 rounded-full text-xs font-medium font-mono"
                    >
                      +{task.xpReward} XP Earned
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {tasks.length === 0 && (
        <div className="glass-panel p-12 flex flex-col items-center justify-center text-center">
          <Target className="w-12 h-12 text-gray-600 mb-4" />
          <h3 className="text-xl font-display font-medium text-white mb-2">No active schedule</h3>
          <p className="text-gray-400 max-w-sm">Use the AI Coach to generate your fast bowling training plan for today.</p>
        </div>
      )}
    </div>
  );
}
