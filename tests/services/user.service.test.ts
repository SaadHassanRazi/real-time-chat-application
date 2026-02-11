/**
 * User Service Tests
 */



import { describe, it, expect, beforeEach } from 'vitest';
import { UserService } from '../../src/services/user.service';



describe('UserService', () => {
  let userService: UserService;



  beforeEach(() => {
    userService = new UserService();
  });



  describe('join', () => {
    it('should add a user successfully', () => {
      const result = userService.join('socket-1', 'alice', 'general');



      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.id).toBe('socket-1');
        expect(result.data.username).toBe('alice');
        expect(result.data.room).toBe('general');
      }
    });



    it('should reject duplicate usernames', () => {
      userService.join('socket-1', 'alice', 'general');
      const result = userService.join('socket-2', 'Alice', 'general');



      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.code).toBe('USERNAME_TAKEN');
      }
    });



    it('should allow same username in different case sensitivity', () => {
      userService.join('socket-1', 'alice', 'general');
      const result = userService.join('socket-2', 'ALICE', 'general');



      // Should fail because username check is case-insensitive
      expect(result.success).toBe(false);
    });
  });