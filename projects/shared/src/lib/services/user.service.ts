import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users = signal<User[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'customer',
      createdAt: new Date('2024-02-20')
    },
    {
      id: '3',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'customer',
      createdAt: new Date('2024-03-10')
    }
  ]);

  /**
   * Get all users
   */
  getUsers() {
    return this.users.asReadonly();
  }

  /**
   * Get user by ID
   */
  getUserById(id: string): User | undefined {
    return this.users().find(u => u.id === id);
  }

  /**
   * Add a new user
   */
  addUser(user: User) {
    this.users.update(users => [...users, user]);
  }

  /**
   * Update existing user
   */
  updateUser(id: string, updates: Partial<User>) {
    this.users.update(users =>
      users.map(u => u.id === id ? { ...u, ...updates } : u)
    );
  }

  /**
   * Delete a user
   */
  deleteUser(id: string) {
    this.users.update(users => users.filter(u => u.id !== id));
  }
}
