/**
 * Express Application Factory
 * Creates and configures the Express application
 */



import express, { Application, Request, Response, NextFunction } from 'express';
import path from 'path';
import { createLogger } from '../services/logger.service';
import { isAppError, AppError, ErrorCodes } from '../types/errors';



const logger = createLogger('Express');



/**
 * Create and configure Express application
 */
export function createApp(): Application {
  const app = express();