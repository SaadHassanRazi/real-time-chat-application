/**
 * Application Configuration
 * Centralized configuration with environment variable validation
 */



import { z } from 'zod';



// Environment schema with validation
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3000').transform(Number),
  
  // Redis configuration for scaling (optional)
  REDIS_URL: z.string().url().optional(),
  REDIS_PASSWORD: z.string().optional(),
  
  // Security
  CORS_ORIGIN: z.string().default('*'),
  
  // Timezone
  DEFAULT_TIMEZONE: z.string().default('Asia/Dhaka'),
});