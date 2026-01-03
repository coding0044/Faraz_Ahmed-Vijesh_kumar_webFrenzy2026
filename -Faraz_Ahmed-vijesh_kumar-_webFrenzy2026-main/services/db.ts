
/**
 * Simulated Database Layer
 * This mimics a real DB connection by persisting to LocalStorage.
 * In a real-world scenario, this would be replaced by actual API calls to a Node/SQLite backend.
 */

const TICKETS_KEY = 'webfrenzy_tickets';
const USERS_KEY = 'webfrenzy_users';
const SESSION_KEY = 'webfrenzy_session';

export const db = {
  getTickets: () => JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]'),
  saveTickets: (tickets: any[]) => localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets)),
  
  getUsers: () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  saveUsers: (users: any[]) => localStorage.setItem(USERS_KEY, JSON.stringify(users)),
  
  getSession: () => JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'),
  saveSession: (user: any) => localStorage.setItem(SESSION_KEY, JSON.stringify(user)),
  clearSession: () => localStorage.removeItem(SESSION_KEY)
};
