import React from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, subMonths, addMonths, getDay } from 'date-fns';

export function CalendarView() {
  const [currentDate, setCurrentDate] = React.useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = monthStart;
  const days = eachDayOfInterval({ start: startDate, end: monthEnd });

  // Generate some mock history based on the month
  const mockHistory = days.map(date => {
    // Randomize some past days to have completions
    if (date < new Date() && Math.random() > 0.3) {
      return { date, completed: true, score: Math.floor(Math.random() * 40) + 60 };
    }
    return { date, completed: false, score: 0 };
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-display font-bold">Training Calendar</h2>
        <div className="flex items-center gap-4 bg-pace-800 rounded-xl p-1 border border-glass-border">
          <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-2 hover:bg-pace-700 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-medium text-white min-w-[120px] text-center">
            {format(currentDate, 'MMMM yyyy')}
          </span>
          <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 hover:bg-pace-700 rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="grid grid-cols-7 gap-4 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-4">
          {/* Empty cells for start of month padding */}
          {Array.from({ length: getDay(monthStart) }).map((_, i) => (
            <div key={`empty-${i}`} className="h-24 rounded-xl border border-transparent" />
          ))}
          
          {mockHistory.map((dayData, i) => {
            const isToday = isSameDay(dayData.date, new Date());
            return (
              <div 
                key={i} 
                className={`h-24 rounded-xl border p-2 flex flex-col transition-colors ${
                  isToday 
                    ? 'border-brand-500 bg-brand-500/5' 
                    : 'border-glass-border bg-pace-800/30 hover:bg-pace-800/60'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-sm font-medium ${isToday ? 'text-brand-500' : 'text-gray-400'}`}>
                    {format(dayData.date, 'd')}
                  </span>
                  {dayData.completed && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                {dayData.completed && (
                  <div className="mt-auto">
                    <div className="text-xs text-gray-500 font-mono">Score</div>
                    <div className="text-sm font-medium text-emerald-400">{dayData.score}%</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
