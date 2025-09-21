/**
 * Strongly-Typed Socket.IO Event Contracts
 * Provides type-safe client ↔ server communication
 */



import { FormattedMessage, User } from './';



// ============================================
// Client → Server Events (what client emits)
// ============================================



export interface JoinRoomPayload {
  readonly username: string;
  readonly room: string;
}



export interface ChatMessagePayload {
  readonly content: string;
  readonly timestamp?: number;
}



export interface TypingPayload {
  readonly isTyping: boolean;
}



// Map of events client can emit to server
export interface ClientToServerEvents {
  joinRoom: (data: JoinRoomPayload) => void;
  chatMessage: (message: string) => void;
  typing: (data: TypingPayload) => void;
  leaveRoom: () => void;
}