export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogRecord {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

const LOG_LEVEL_WEIGHT: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

/**
 * Serializes a structured LogRecord into a JSON string.
 */
export function formatLogRecord(record: LogRecord): string {
  return JSON.stringify(record);
}

/**
 * Structured logger for agent lifecycle and queue events.
 */
export class Logger {
  private readonly minLevel: LogLevel;

  constructor(minLevel: LogLevel = 'debug') {
    this.minLevel = minLevel;
  }

  getMinLevel(): LogLevel {
    return this.minLevel;
  }

  shouldLog(level: LogLevel): boolean {
    return LOG_LEVEL_WEIGHT[level] >= LOG_LEVEL_WEIGHT[this.minLevel];
  }

  log(level: LogLevel, message: string, context?: Record<string, unknown>): LogRecord {
    const record: LogRecord = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
    };
    if (LOG_LEVEL_WEIGHT[level] >= LOG_LEVEL_WEIGHT[this.minLevel]) {
      console.log(JSON.stringify(record));
    }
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
