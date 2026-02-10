/**
 * Validation Schema Tests
 */



import { describe, it, expect } from 'vitest';
import { 
  usernameSchema, 
  roomSchema, 
  messageSchema, 
  joinRoomSchema,
  validate 
} from '../../src/validation/schemas';



describe('Validation Schemas', () => {
  describe('usernameSchema', () => {
    it('should accept valid usernames', () => {
      expect(usernameSchema.safeParse('alice').success).toBe(true);
      expect(usernameSchema.safeParse('Bob_123').success).toBe(true);
      expect(usernameSchema.safeParse('user-name').success).toBe(true);
    });



    it('should reject too short usernames', () => {
      const result = usernameSchema.safeParse('a');
      expect(result.success).toBe(false);
    });



    it('should reject too long usernames', () => {
      const result = usernameSchema.safeParse('a'.repeat(21));
      expect(result.success).toBe(false);
    });



    it('should reject usernames with special characters', () => {
      expect(usernameSchema.safeParse('user@name').success).toBe(false);
      expect(usernameSchema.safeParse('user name').success).toBe(false);
      expect(usernameSchema.safeParse('user!').success).toBe(false);
    });