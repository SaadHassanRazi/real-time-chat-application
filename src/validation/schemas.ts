/**
 * Validation Schemas
 * Zod schemas for runtime validation of all inputs
 */



import { z } from 'zod';



// ============================================
// Username Validation
// ============================================



export const usernameSchema = z
  .string()
  .transform((val) => val.trim())
  .pipe(
    z.string()
      .min(2, 'Username must be at least 2 characters')
      .max(20, 'Username must be at most 20 characters')
      .regex(
        /^[a-zA-Z0-9_-]+$/,
        'Username can only contain letters, numbers, underscores, and hyphens'
      )
  );



// ============================================
// Room Validation
// ============================================



export const roomSchema = z
  .string()
  .min(1, 'Room name is required')
  .max(50, 'Room name must be at most 50 characters')
  .regex(
    /^[a-zA-Z0-9_\- ]+$/,
    'Room name can only contain letters, numbers, spaces, underscores, and hyphens'
  )
  .transform((val) => val.trim());