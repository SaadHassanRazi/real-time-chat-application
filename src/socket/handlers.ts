/**
 * Socket.IO Event Handlers
 * Decoupled socket event handlers with proper typing
 */



import { TypedSocket, TypedServer, SocketEvents, JoinRoomPayload } from '../types/socket.types';
import { userService } from '../services/user.service';
import { messageService } from '../services/message.service';
import { validate, joinRoomSchema, messageSchema } from '../validation/schemas';
import { createLogger } from '../services/logger.service';



const logger = createLogger('SocketHandler');



/**
 * Broadcast room users update to all users in a room
 */
function broadcastRoomUsers(io: TypedServer, room: string): void {
  const users = userService.getRoomUsers(room);
  io.to(room).emit(SocketEvents.ROOM_USERS, { room, users });
}



/**
 * Handle user joining a room
 */
export function handleJoinRoom(
  io: TypedServer,
  socket: TypedSocket,
  data: JoinRoomPayload
): void {
  logger.debug('Join room attempt', { socketId: socket.id, data });



  // Validate input
  const validationResult = validate(joinRoomSchema, data);
  if (!validationResult.success) {
    logger.warn('Join room validation failed', { 
      socketId: socket.id, 
      error: validationResult.error.message 
    });
    socket.emit(SocketEvents.USERNAME_ERROR, validationResult.error.message);
    return;
  }



  const { username, room } = validationResult.data;



  // Attempt to join
  const joinResult = userService.join(socket.id, username, room);
  if (!joinResult.success) {
    logger.warn('Join room failed', { 
      socketId: socket.id, 
      error: joinResult.error.message 
    });
    socket.emit(SocketEvents.USERNAME_ERROR, joinResult.error.message);
    return;
  }