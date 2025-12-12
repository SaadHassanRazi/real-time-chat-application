/**
 * Message Service
 * Handles message formatting and processing
 */



import moment from 'moment-timezone';
import { FormattedMessage } from '../types';
import { config } from '../config';



export interface MessageOptions {
  timezone?: string;
  format?: string;
}



const DEFAULT_OPTIONS: Required<MessageOptions> = {
  timezone: config.env.DEFAULT_TIMEZONE,
  format: 'h:mm a',
};



/**
 * Format a message with timestamp
 */
export function formatMessage(
  username: string,
  text: string,
  options: MessageOptions = {}
): FormattedMessage {
  const { timezone, format } = { ...DEFAULT_OPTIONS, ...options };
  
  return Object.freeze({
    username,
    text,
    time: moment().tz(timezone).format(format),
  });
}