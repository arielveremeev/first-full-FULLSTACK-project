import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly USERS_KEY = 'app_users';
  private readonly AUTH_KEY = 'app_auth_session';

  constructor() {
    this.initializeStorage();
  }

  private initializeStorage(): void {
    if (!localStorage.getItem(this.USERS_KEY)) {
      const initialUsers: User[] = [];
      localStorage.setItem(this.USERS_KEY, JSON.stringify(initialUsers));
    }
  }

  getUsers(): User[] {
    const usersJson = localStorage.getItem(this.USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  }

  getUserById(id: string): User | null {
    const users = this.getUsers();
    return users.find(u => u.id === id) || null;
  }

  addUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const users = this.getUsers();
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    users.push(newUser);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return newUser;
  }

  updateUser(id: string, userData: Partial<Omit<User, 'id' | 'createdAt'>>): User | null {
    const users = this.getUsers();
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) return null;
    
    const updatedUser: User = {
      ...users[userIndex],
      ...userData
    };
    users[userIndex] = updatedUser;
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return updatedUser;
  }

  deleteUser(id: string): boolean {
    const users = this.getUsers();
    const filteredUsers = users.filter(u => u.id !== id);
    
    if (filteredUsers.length === users.length) return false;
    
    localStorage.setItem(this.USERS_KEY, JSON.stringify(filteredUsers));
    return true;
  }

  setAuthSession(username: string): void {
    const session = {
      username,
      loginTime: new Date().toISOString(),
      isLoggedIn: true
    };
    localStorage.setItem(this.AUTH_KEY, JSON.stringify(session));
  }

  getAuthSession(): any {
    const sessionJson = localStorage.getItem(this.AUTH_KEY);
    return sessionJson ? JSON.parse(sessionJson) : null;
  }

  clearAuthSession(): void {
    localStorage.removeItem(this.AUTH_KEY);
  }

  isUserLoggedIn(): boolean {
    const session = this.getAuthSession();
    return session && session.isLoggedIn === true;
  }
}
