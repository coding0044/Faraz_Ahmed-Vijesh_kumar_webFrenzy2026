
import React from 'react';
import { Ticket, TicketStatus, TicketPriority } from '../types';
import { Edit2, Trash2, AlertTriangle, ChevronRight } from 'lucide-react';

interface TicketListProps {
  tickets: Ticket[];
  loading: boolean;
  onEdit: (ticket: Ticket) => void;
  onDelete: (id: string) => void;
  onStatusToggle: (id: string, currentStatus: TicketStatus) => void;
}

const TicketList: React.FC<TicketListProps> = ({ tickets, loading, onEdit, onDelete, onStatusToggle }) => {
  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-slate-500">Loading tickets...</p>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center">
        <p className="text-slate-500">No tickets found. Create one to get started!</p>
      </div>
    );
  }

  const getPriorityColor = (priority: TicketPriority) => {
    switch (priority) {
      case TicketPriority.HIGH: return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case TicketPriority.MEDIUM: return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case TicketPriority.LOW: return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
    }
  };

  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN: return 'border-amber-500 text-amber-600';
      case TicketStatus.IN_PROGRESS: return 'border-purple-500 text-purple-600';
      case TicketStatus.RESOLVED: return 'border-emerald-500 text-emerald-600';
    }
  };

  const isOverdue = (ticket: Ticket) => {
    if (ticket.status !== TicketStatus.OPEN) return false;
    const hours24 = 24 * 60 * 60 * 1000;
    return Date.now() - ticket.createdAt > hours24;
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
            <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Subject</th>
            <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Priority</th>
            <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Category</th>
            <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Created</th>
            <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="font-medium dark:text-white flex items-center gap-2">
                      {ticket.subject}
                      {isOverdue(ticket) && (
                        <span className="text-red-500 inline-flex items-center" title="Overdue (> 24h)">
                          <AlertTriangle size={14} className="animate-pulse" />
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{ticket.description}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority}
                </span>
              </td>
              <td className="px-6 py-4">
                <button 
                  onClick={() => onStatusToggle(ticket.id, ticket.status)}
                  className={`flex items-center gap-1.5 px-3 py-1 border rounded-lg text-xs font-semibold transition-all hover:scale-105 active:scale-95 ${getStatusColor(ticket.status)} bg-white dark:bg-slate-800`}
                >
                  {ticket.status}
                  <ChevronRight size={14} />
                </button>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                {ticket.category}
              </td>
              <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                {new Date(ticket.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button 
                    onClick={() => onEdit(ticket)}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => onDelete(ticket.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TicketList;
