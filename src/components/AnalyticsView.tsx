import React from 'react';
import { Activity, TrendingUp, Clock, Zap } from 'lucide-react';

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-display font-bold mb-6">Performance Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Balls Bowled" value="1,240" trend="+15% this month" icon={<Activity />} color="blue" />
        <StatCard title="Average Pace" value="132 km/h" trend="+2 km/h this month" icon={<Zap />} color="brand" />
        <StatCard title="Workout Compliance" value="92%" trend="Consistent" icon={<TrendingUp />} color="emerald" />
        <StatCard title="Recovery Quality" value="8.4/10" trend="Optimal" icon={<Clock />} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="glass-card p-6 min-h-[300px] flex flex-col">
          <h3 className="font-display font-medium text-lg mb-4 text-white">Workload Over Time</h3>
          <div className="flex-1 flex items-end gap-2 pb-4">
            {/* Mock Chart */}
            {[40, 65, 55, 80, 45, 90, 75, 60, 85, 70].map((h, i) => (
              <div key={i} className="flex-1 bg-pace-700 rounded-t-sm relative group">
                <div 
                  className="absolute bottom-0 w-full bg-brand-500 rounded-t-sm transition-all duration-500" 
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 uppercase tracking-wider font-medium">
            <span>Week 1</span>
            <span>Week 10</span>
          </div>
        </div>

        <div className="glass-card p-6 min-h-[300px] flex flex-col">
          <h3 className="font-display font-medium text-lg mb-4 text-white">Pace Progression</h3>
          <div className="flex-1 flex items-end gap-2 pb-4">
            {/* Mock Chart */}
            {[50, 52, 55, 58, 60, 65, 72, 75, 85, 90].map((h, i) => (
              <div key={i} className="flex-1 bg-pace-700 rounded-t-sm relative group">
                <div 
                  className="absolute bottom-0 w-full bg-purple-500 rounded-t-sm transition-all duration-500" 
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 uppercase tracking-wider font-medium">
            <span>Start</span>
            <span>Current</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon, color }: { title: string, value: string, trend: string, icon: React.ReactNode, color: 'blue' | 'brand' | 'emerald' | 'purple' }) {
  const colorMap = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    brand: 'text-brand-500 bg-brand-500/10 border-brand-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  };

  return (
    <div className="glass-card p-5">
      <div className="flex justify-between items-start mb-4">
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <div className={`p-2 rounded-lg border ${colorMap[color]}`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-4 h-4' })}
        </div>
      </div>
      <h4 className="text-2xl font-display font-bold text-white mb-1">{value}</h4>
      <p className="text-xs text-gray-500 font-medium tracking-wide">{trend}</p>
    </div>
  );
}
