/**
 * Logger Service
 * Structured logging with different log levels
 */



import { config } from '../config';



// Log levels
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}



// Log entry structure
interface LogEntry {
  level: keyof typeof LogLevel;
  message: string;
  timestamp: string;
  context?: string | undefined;
  data?: Record<string, unknown> | undefined;
  error?: {
    message: string;
    stack?: string | undefined;
    code?: string | undefined;
  };
}



// Logger configuration
interface LoggerConfig {
  level: LogLevel;
  context?: string | undefined;
  enableColors: boolean;
}



// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  debug: '\x1b[36m',   // Cyan
  info: '\x1b[32m',    // Green
  warn: '\x1b[33m',    // Yellow
  error: '\x1b[31m',   // Red
  context: '\x1b[35m', // Magenta
} as const;



class Logger {
  private config: LoggerConfig;