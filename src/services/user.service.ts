/**
 * User Service
 * Handles user management with proper encapsulation and type safety
 */



import { User } from '../types';
import { UserError, ErrorCodes, Result, success, failure } from '../types/errors';
import { createLogger } from './logger.service';



const logger = createLogger('UserService');



// User store interface for dependency injection
export interface UserStore {
  add(user: User): void;
  remove(id: string): User | undefined;
  findById(id: string): User | undefined;
  findByUsername(username: string): User | undefined;
  findByRoom(room: string): readonly User[];
  getAll(): readonly User[];
  clear(): void;
  count(): number;
}



// In-memory implementation
class InMemoryUserStore implements UserStore {
  private users: Map<string, User> = new Map();
  private usernameIndex: Map<string, string> = new Map(); // username -> id



  add(user: User): void {
    this.users.set(user.id, user);
    this.usernameIndex.set(user.username.toLowerCase(), user.id);
  }



  remove(id: string): User | undefined {
    const user = this.users.get(id);
    if (user) {
      this.users.delete(id);
      this.usernameIndex.delete(user.username.toLowerCase());
    }
    return user;
  }



  findById(id: string): User | undefined {
    return this.users.get(id);
  }