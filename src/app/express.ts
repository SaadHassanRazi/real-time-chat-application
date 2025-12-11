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

  // Security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
  });



  // Request logging
  app.use((req, _res, next) => {
    logger.debug('Incoming request', {
      method: req.method,
      path: req.path,
      ip: req.ip,
    });
    next();
  });



  // Parse JSON bodies
  app.use(express.json({ limit: '10kb' }));



  // Serve static files
  app.use(express.static(path.join(__dirname, '../../public')));