// Logger utility for error tracking and monitoring

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: Date;
  context?: Record<string, any>;
  error?: Error;
}

class Logger {
  private level: LogLevel;
  private logs: LogEntry[] = [];
  private maxLogs: number;

  constructor(level: LogLevel = LogLevel.INFO, maxLogs: number = 1000) {
    this.level = level;
    this.maxLogs = maxLogs;
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.level;
  }

  private addLog(entry: LogEntry): void {
    this.logs.push(entry);
    
    // Keep only the last maxLogs entries
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    // Send to external service in production
    if (process.env.NODE_ENV === 'production') {
      this.sendToExternalService(entry);
    }
  }

  private sendToExternalService(entry: LogEntry): void {
    // In a real application, you would send this to your logging service
    // like Sentry, LogRocket, or your own logging API
    console.log('Sending to external service:', entry);
  }

  debug(message: string, context?: Record<string, any>): void {
    if (!this.shouldLog(LogLevel.DEBUG)) return;
    
    this.addLog({
      level: LogLevel.DEBUG,
      message,
      timestamp: new Date(),
      context,
    });
    
    console.debug(`[DEBUG] ${message}`, context);
  }

  info(message: string, context?: Record<string, any>): void {
    if (!this.shouldLog(LogLevel.INFO)) return;
    
    this.addLog({
      level: LogLevel.INFO,
      message,
      timestamp: new Date(),
      context,
    });
    
    console.info(`[INFO] ${message}`, context);
  }

  warn(message: string, context?: Record<string, any>): void {
    if (!this.shouldLog(LogLevel.WARN)) return;
    
    this.addLog({
      level: LogLevel.WARN,
      message,
      timestamp: new Date(),
      context,
    });
    
    console.warn(`[WARN] ${message}`, context);
  }

  error(message: string, error?: Error, context?: Record<string, any>): void {
    if (!this.shouldLog(LogLevel.ERROR)) return;
    
    this.addLog({
      level: LogLevel.ERROR,
      message,
      timestamp: new Date(),
      context,
      error,
    });
    
    console.error(`[ERROR] ${message}`, error, context);
  }

  // Get logs for debugging
  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  // Clear logs
  clearLogs(): void {
    this.logs = [];
  }

  // Set log level
  setLevel(level: LogLevel): void {
    this.level = level;
  }
}

// Create singleton instance
export const logger = new Logger(
  process.env.NODE_ENV === 'development' ? LogLevel.DEBUG : LogLevel.INFO
);

// React hook for logging
export function useLogger() {
  return {
    debug: logger.debug.bind(logger),
    info: logger.info.bind(logger),
    warn: logger.warn.bind(logger),
    error: logger.error.bind(logger),
  };
}

// Error boundary logger
export function logError(error: Error, errorInfo?: any): void {
  logger.error('React Error Boundary caught an error', error, {
    componentStack: errorInfo?.componentStack,
    errorBoundary: errorInfo?.errorBoundary,
  });
}

// API error logger
export function logApiError(url: string, status: number, error: any): void {
  logger.error(`API Error: ${url}`, new Error(`HTTP ${status}`), {
    url,
    status,
    response: error,
  });
}

// Performance logger
export function logPerformance(name: string, duration: number, context?: Record<string, any>): void {
  logger.info(`Performance: ${name}`, {
    duration,
    ...context,
  });
}
