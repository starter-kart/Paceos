import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Dashboard as DashboardStats } from './components/Dashboard';
import { DailyPlanner } from './components/DailyPlanner';
import { AIPlannerInput } from './components/AIPlannerInput';
import { AICoach } from './components/AICoach';
import { CalendarView } from './components/CalendarView';
import { AnalyticsView } from './components/AnalyticsView';
import { Task, DaySchedule, UserStats } from './types';
import { Target, Activity, LayoutDashboard, Calendar, Settings, MessageSquare, Zap } from 'lucide-react';

// Mock Initial Data
const INITIAL_STATS: UserStats = {
  xp: 4500,
  level: 5,
  streak: 12,
  rank: 'Top 10%',
  completedTasksToday: 0,
  totalTasksToday: 0,
  practiceHours: 145,
  bowlingHours: 82,
};

export default function App() {
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);
  const [schedulesContext, setSchedulesContext] = useState<DaySchedule[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ai-coach' | 'calendar' | 'analytics'>('dashboard');
  const prevCompletedRef = useRef(0);

  useEffect(() => {
    if (stats.totalTasksToday > 0 && stats.completedTasksToday === stats.totalTasksToday) {
      if (prevCompletedRef.current < stats.totalTasksToday) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#e3fc30', '#b8cc23', '#ffffff', '#22c55e']
        });
      }
    }
    prevCompletedRef.current = stats.completedTasksToday;
  }, [stats.completedTasksToday, stats.totalTasksToday]);

  const handleScheduleGenerated = (schedules: DaySchedule[]) => {
    setSchedulesContext(schedules);
    // For MVP, just take the first day and set it as today's tasks
    if (schedules.length > 0) {
      const tasks = schedules[0].tasks;
      setTodayTasks(tasks);
      setStats(prev => ({ ...prev, totalTasksToday: tasks.length, completedTasksToday: 0 }));
    }
  };

  const handleToggleTask = (taskId: string) => {
    setTodayTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const isCompleting = !t.completed;
        const subtasks = t.subtasks.map(s => ({ ...s, completed: isCompleting }));
        
        // Handle XP
        if (isCompleting) {
          setStats(s => ({ 
            ...s, 
            xp: s.xp + t.xpReward,
            completedTasksToday: s.completedTasksToday + 1
          }));
        } else {
          setStats(s => ({ 
            ...s, 
            xp: s.xp - t.xpReward,
            completedTasksToday: s.completedTasksToday - 1
          }));
        }

        return { ...t, completed: isCompleting, subtasks };
      }
      return t;
    }));
  };

  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    setTodayTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const subtasks = t.subtasks.map(s => s.id === subtaskId ? { ...s, completed: !s.completed } : s);
        
        // Auto-complete task if all subtasks are done
        const allDone = subtasks.every(s => s.completed);
        let wasAlreadyDone = t.completed;

        if (allDone && !wasAlreadyDone) {
          setStats(s => ({ 
            ...s, 
            xp: s.xp + t.xpReward,
            completedTasksToday: s.completedTasksToday + 1
          }));
        } else if (!allDone && wasAlreadyDone) {
          setStats(s => ({ 
            ...s, 
            xp: s.xp - t.xpReward,
            completedTasksToday: s.completedTasksToday - 1
          }));
        }

        return { ...t, subtasks, completed: allDone };
      }
      return t;
    }));
  };

  return (
    <div className="min-h-screen bg-pace-900 text-white flex">
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-64 border-r border-glass-border bg-pace-900/50 flex flex-col fixed inset-y-0 z-50">
        <div className="p-6 flex items-center gap-3 border-b border-glass-border">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6 text-brand-900" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden lg:block">PaceOS</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem icon={<LayoutDashboard />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<MessageSquare />} label="AI Coach" active={activeTab === 'ai-coach'} onClick={() => setActiveTab('ai-coach')} />
          <NavItem icon={<Calendar />} label="Calendar" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} />
          <NavItem icon={<Activity />} label="Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} />
        </nav>

        <div className="p-4 border-t border-glass-border">
          <NavItem icon={<Settings />} label="Settings" active={false} onClick={() => {}} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-20 lg:ml-64 p-6 lg:p-10 max-w-7xl mx-auto w-full">
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-display font-bold mb-2">Fast Bowler Hub</h1>
            <p className="text-gray-400">Track your training, build discipline, and gain pace.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
               <p className="text-sm font-medium text-white">Dawar Tariq</p>
               <p className="text-xs text-brand-500 font-mono">Lvl {stats.level} Strike Bowler</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-pace-700 border border-brand-500/30" />
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <DashboardStats stats={stats} />
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Main Planner Area */}
              <div className="xl:col-span-2 space-y-6">
                <div>
                  <h2 className="text-xl font-display font-medium mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-brand-500" /> Today's Protocol
                  </h2>
                  <DailyPlanner 
                    tasks={todayTasks} 
                    onToggleTask={handleToggleTask}
                    onToggleSubtask={handleToggleSubtask}
                  />
                </div>
              </div>

              {/* Sidebar Modules */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">AI Schedule Importer</h3>
                  <AIPlannerInput onScheduleGenerated={handleScheduleGenerated} />
                </div>
                
                {/* Example of Weekly Review Snippet */}
                <div className="glass-card p-5">
                  <h3 className="font-display font-medium mb-4 text-white">Weekly Focus</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Wrist Position</span>
                      <span className="text-brand-500">In Progress</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Run-up Momentum</span>
                      <span className="text-emerald-500">Achieved</span>
                    </div>
                    <div className="w-full h-1 bg-pace-700 rounded-full mt-2">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: '65%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai-coach' && (
          <AICoach scheduleContext={schedulesContext} />
        )}
        
        {activeTab === 'calendar' && (
          <CalendarView />
        )}
        
        {activeTab === 'analytics' && (
          <AnalyticsView />
        )}

      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-center lg:justify-start gap-3 p-3 rounded-xl transition-all ${
        active 
          ? 'bg-brand-500/10 text-brand-500 font-medium' 
          : 'text-gray-400 hover:text-white hover:bg-pace-800'
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span className="hidden lg:block">{label}</span>
    </button>
  );
}
