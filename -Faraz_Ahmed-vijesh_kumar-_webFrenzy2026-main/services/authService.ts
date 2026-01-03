
import { db } from './db';
import { User } from '../types';

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    // Artificial delay
    await new Promise(r => setTimeout(r, 500));
    
    const users = db.getUsers();
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    const { password: _, ...userWithoutPassword } = user;
    db.saveSession(userWithoutPassword);
    return userWithoutPassword;
  },

  register: async (username: string, email: string, password: string): Promise<User> => {
    await new Promise(r => setTimeout(r, 500));
    
    const users = db.getUsers();
    if (users.find((u: any) => u.email === email)) {
      throw new Error('Email already exists');
    }
    
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      email,
      password
    };
    
    users.push(newUser);
    db.saveUsers(users);
    
    const { password: _, ...userWithoutPassword } = newUser;
    db.saveSession(userWithoutPassword);
    return userWithoutPassword;
  },

  logout: async (): Promise<void> => {
    db.clearSession();
  },

  getCurrentUser: async (): Promise<User | null> => {
    return db.getSession();
  }
};
