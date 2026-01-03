
import React from 'react';
import { Stats } from '../types';
import { TicketCheck, Clock, CheckCircle2, ListFilter } from 'lucide-react';

interface StatsHeaderProps {
  stats: Stats;
}

const StatsHeader: React.FC<StatsHeaderProps> = ({ stats }) => {
  const cards = [
    { label: 'Total Tickets', value: stats.total, icon: ListFilter, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Open', value: stats.open, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'In Progress', value: stats.inProgress, icon: TicketCheck, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => (
        <div key={card.label} className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{card.label}</p>
            <h3 className="text-2xl font-bold dark:text-white">{card.value}</h3>
          </div>
          <div className={`${card.bg} ${card.color} p-3 rounded-lg`}>
            <card.icon size={24} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsHeader;
