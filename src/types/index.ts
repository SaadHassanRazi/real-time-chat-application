/**
 * Core Type Definitions for Chat Application
 * All types are immutable for safety
 */



// ============================================
// User Types
// ============================================



export interface User {
  readonly id: string;
  readonly username: string;
  readonly room: string;
}



export interface UserWithMetadata extends User {
  readonly joinedAt: Date;
  readonly lastActivity?: Date;
}



// ============================================
// Message Types
// ============================================



export interface FormattedMessage {
  readonly username: string;
  readonly text: string;
  readonly time: string;
}



export interface MessageWithId extends FormattedMessage {
  readonly id: string;
  readonly timestamp: number;
}