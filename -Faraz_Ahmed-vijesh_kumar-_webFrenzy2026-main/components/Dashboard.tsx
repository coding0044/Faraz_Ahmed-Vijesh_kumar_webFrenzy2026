
import React, { useState, useEffect, useMemo } from 'react';
import { Ticket, User, TicketStatus, TicketPriority, Stats } from '../types';
import { ticketService } from '../services/ticketService';
import StatsHeader from './StatsHeader';
import TicketList from './TicketList';
import TicketModal from './TicketModal';
import { Plus, LogOut, Moon, Sun, Search, Filter, Download, AlertCircle, X } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, isDarkMode, onToggleTheme }) => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  
  // Custom Delete Modal State
  const [ticketToDelete, setTicketToDelete] = useState<string | null>(null);
  
  // Search and Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | 'All'>('All');

  const fetchTickets = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await ticketService.getAll(user.id);
      setTickets(data);
    } catch (error) {
      console.error("Failed to fetch tickets", error);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [user.id]);

  const stats = useMemo<Stats>(() => {
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === TicketStatus.OPEN).length,
      inProgress: tickets.filter(t => t.status === TicketStatus.IN_PROGRESS).length,
      resolved: tickets.filter(t => t.status === TicketStatus.RESOLVED).length
    };
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      const matchesSearch = t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           t.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    }).sort((a, b) => b.createdAt - a.createdAt);
  }, [tickets, searchQuery, priorityFilter]);

  const handleCreateOrUpdate = async (ticketData: any) => {
    if (editingTicket) {
      await ticketService.update(editingTicket.id, ticketData);
    } else {
      await ticketService.create({ ...ticketData, userId: user.id, status: TicketStatus.OPEN });
    }
    setIsModalOpen(false);
    setEditingTicket(null);
    fetchTickets(true);
  };

  const confirmDelete = async () => {
    if (ticketToDelete) {
      await ticketService.delete(ticketToDelete);
      setTicketToDelete(null);
      fetchTickets(true);
    }
  };

  const handleStatusToggle = async (id: string, currentStatus: TicketStatus) => {
    let nextStatus: TicketStatus;
    if (currentStatus === TicketStatus.OPEN) nextStatus = TicketStatus.IN_PROGRESS;
    else if (currentStatus === TicketStatus.IN_PROGRESS) nextStatus = TicketStatus.RESOLVED;
    else nextStatus = TicketStatus.OPEN;
    
    await ticketService.update(id, { status: nextStatus });
    fetchTickets(true);
  };

  const handleExportCSV = () => {
    const headers = ['Subject', 'Description', 'Category', 'Priority', 'Status', 'Date'];
    const rows = tickets.map(t => [
      t.subject,
      t.description.replace(/,/g, ' '),
      t.category,
      t.priority,
      t.status,
      new Date(t.createdAt).toLocaleDateString()
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `support_tickets_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Navbar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">WebFrenzy Support</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back, {user.username}</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
          </button>
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button 
            onClick={() => { setEditingTicket(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
          >
            <Plus size={18} />
            <span>New Ticket</span>
          </button>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-500 hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      <StatsHeader stats={stats} />

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="text-slate-400" size={18} />
          <select 
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="flex-1 md:flex-none px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none"
          >
            <option value="All">All Priorities</option>
            {Object.values(TicketPriority).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <TicketList 
        tickets={filteredTickets} 
        loading={loading}
        onEdit={(t) => { setEditingTicket(t); setIsModalOpen(true); }}
        onDelete={(id) => setTicketToDelete(id)}
        onStatusToggle={handleStatusToggle}
      />

      {/* Modals */}
      {isModalOpen && (
        <TicketModal 
          ticket={editingTicket}
          onClose={() => { setIsModalOpen(false); setEditingTicket(null); }}
          onSubmit={handleCreateOrUpdate}
        />
      )}

      {/* Confirmation Modal */}
      {ticketToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center mb-4">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Delete Ticket?</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">This action cannot be undone. Are you sure you want to remove this ticket from the system?</p>
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setTicketToDelete(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition-colors shadow-lg shadow-red-500/20"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
