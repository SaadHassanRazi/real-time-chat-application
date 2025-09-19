/**
 * Socket.IO Server Factory
 * Creates and configures the Socket.IO server with proper typing
 */



import { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { TypedServer, ServerToClientEvents, ClientToServerEvents, InterServerEvents, SocketData } from '../types/socket.types';
import { config } from '../config';
import { createLogger } from '../services/logger.service';



const logger = createLogger('SocketFactory');



export interface SocketServerOptions {
  cors?: {
    origin: string | string[];
    methods?: string[];
    credentials?: boolean;
  };
  pingTimeout?: number;
  pingInterval?: number;
  maxHttpBufferSize?: number;
}



/**
 * Create a typed Socket.IO server
 */
export function createSocketServer(
  httpServer: HttpServer,
  options: SocketServerOptions = {}
): TypedServer {
  const defaultOptions: SocketServerOptions = {
    cors: {
      origin: config.env.CORS_ORIGIN,
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: config.socket.pingTimeout,
    pingInterval: config.socket.pingInterval,
    maxHttpBufferSize: config.socket.maxBufferSize,
  };



  const mergedOptions = { ...defaultOptions, ...options };