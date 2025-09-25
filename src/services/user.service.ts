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

  findByUsername(username: string): User | undefined {
    const id = this.usernameIndex.get(username.toLowerCase());
    return id ? this.users.get(id) : undefined;
  }



  findByRoom(room: string): readonly User[] {
    return Array.from(this.users.values()).filter(
      (user) => user.room.toLowerCase() === room.toLowerCase()
    );
  }



  getAll(): readonly User[] {
    return Array.from(this.users.values());
  }



  clear(): void {
    this.users.clear();
    this.usernameIndex.clear();
  }



  count(): number {
    return this.users.size;
  }
}



// User service class
export class UserService {
  constructor(private readonly store: UserStore = new InMemoryUserStore()) {}



  /**
   * Add a new user to the chat
   */
  join(id: string, username: string, room: string): Result<User, UserError> {
    // Check for duplicate username
    const existingUser = this.store.findByUsername(username);
    if (existingUser) {
      logger.warn('Username already taken', { username, attemptedId: id });
      return failure(new UserError('Username is already taken', ErrorCodes.USERNAME_TAKEN));
    }



    const user: User = Object.freeze({ id, username, room });
    this.store.add(user);
    
    logger.info('User joined', { userId: id, username, room });
    return success(user);
  }