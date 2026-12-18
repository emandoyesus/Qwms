export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogRecord {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

/**
 * Structured logger for agent lifecycle and queue events.
 */
export class Logger {
  log(level: LogLevel, message: string, context?: Record<string, unknown>): LogRecord {
    const record: LogRecord = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
    };
    console.log(JSON.stringify(record));
    return record;
  }

  debug(message: string, context?: Record<string, unknown>): LogRecord {
    return this.log('debug', message, context);
  }

  info(message: string, context?: Record<string, unknown>): LogRecord {
    return this.log('info', message, context);
  }

  warn(message: string, context?: Record<string, unknown>): LogRecord {
    return this.log('warn', message, context);
  }

  error(message: string, context?: Record<string, unknown>): LogRecord {
    return this.log('error', message, context);
  }
}
