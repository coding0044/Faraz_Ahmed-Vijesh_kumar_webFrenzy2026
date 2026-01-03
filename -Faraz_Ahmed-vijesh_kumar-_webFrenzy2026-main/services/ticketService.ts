
import { db } from './db';
import { Ticket, TicketStatus, TicketPriority, TicketCategory } from '../types';

export const ticketService = {
  getAll: async (userId: string): Promise<Ticket[]> => {
    // Artificial delay to simulate network latency
    await new Promise(r => setTimeout(r, 200));
    const all = db.getTickets();
    return all.filter((t: Ticket) => t.userId === userId);
  },

  create: async (ticket: Omit<Ticket, 'id' | 'createdAt'>): Promise<Ticket> => {
    await new Promise(r => setTimeout(r, 200));
    const tickets = db.getTickets();
    const newTicket: Ticket = {
      ...ticket,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    tickets.push(newTicket);
    db.saveTickets(tickets);
    return newTicket;
  },

  update: async (id: string, updates: Partial<Ticket>): Promise<Ticket> => {
    await new Promise(r => setTimeout(r, 200));
    const tickets = db.getTickets();
    const index = tickets.findIndex((t: Ticket) => t.id === id);
    if (index === -1) throw new Error('Ticket not found');
    
    tickets[index] = { ...tickets[index], ...updates };
    db.saveTickets(tickets);
    return tickets[index];
  },

  delete: async (id: string): Promise<void> => {
    await new Promise(r => setTimeout(r, 200));
    const tickets = db.getTickets();
    const filtered = tickets.filter((t: Ticket) => t.id !== id);
    db.saveTickets(filtered);
  }
};
