export interface RetryOptions {
  maxAttempts: number;
  baseDelayMs: number;
  backoffFactor?: number;
  maxDelayMs?: number;
}

/**
 * Computes retry eligibility and exponential backoff delays for failed tasks.
 */
export class RetryPolicy {
  private readonly maxAttempts: number;
  private readonly baseDelayMs: number;
  private readonly backoffFactor: number;
  private readonly maxDelayMs?: number;

  constructor(options: RetryOptions) {
    if (options.maxAttempts <= 0) {
      throw new Error('RetryPolicy maxAttempts must be greater than zero');
    }
    if (options.baseDelayMs < 0) {
      throw new Error('RetryPolicy baseDelayMs must be non-negative');
    }
    if (options.backoffFactor !== undefined && options.backoffFactor < 1) {
      throw new Error('RetryPolicy backoffFactor must be at least 1');
    }
    if (options.maxDelayMs !== undefined && options.maxDelayMs < 0) {
      throw new Error('RetryPolicy maxDelayMs must be non-negative');
    }
    this.maxAttempts = options.maxAttempts;
    this.baseDelayMs = options.baseDelayMs;
    this.backoffFactor = options.backoffFactor ?? 2;
    this.maxDelayMs = options.maxDelayMs;
  }

  shouldRetry(attempt: number): boolean {
    return attempt < this.maxAttempts;
  }

  getMaxAttempts(): number {
    return this.maxAttempts;
  }

  getBackoffFactor(): number {
    return this.backoffFactor;
  }

  getDelayMs(attempt: number): number {
    const delay = this.baseDelayMs * Math.pow(this.backoffFactor, Math.max(0, attempt - 1));
    return this.maxDelayMs !== undefined ? Math.min(delay, this.maxDelayMs) : delay;
  }
}
