
export enum TicketPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum TicketStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved'
}

export enum TicketCategory {
  TECHNICAL = 'Technical',
  BILLING = 'Billing',
  GENERAL = 'General'
}

export interface Ticket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Stats {
  open: number;
  inProgress: number;
  resolved: number;
  total: number;
}
