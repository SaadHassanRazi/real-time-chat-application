/**
 * Message Service Tests
 */



import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { 
  formatMessage, 
  createBotMessage, 
  createWelcomeMessage,
  createUserJoinedMessage,
  createUserLeftMessage,
  MessageService 
} from '../../src/services/message.service';



// Mock moment-timezone
vi.mock('moment-timezone', () => ({
  default: () => ({
    tz: () => ({
      format: () => '10:30 am',
    }),
  }),
}));



describe('Message Service', () => {
  describe('formatMessage', () => {
    it('should format message with username and text', () => {
      const message = formatMessage('alice', 'Hello, world!');



      expect(message.username).toBe('alice');
      expect(message.text).toBe('Hello, world!');
      expect(message.time).toBe('10:30 am');
    });



    it('should create immutable message', () => {
      const message = formatMessage('alice', 'Hello');



      expect(Object.isFrozen(message)).toBe(true);
    });
  });