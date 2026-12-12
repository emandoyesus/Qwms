export interface RetryOptions {
  maxAttempts: number;
  baseDelayMs: number;
  backoffFactor?: number;
}

/**
 * Computes retry eligibility and exponential backoff delays for failed tasks.
 */
export class RetryPolicy {
  private readonly maxAttempts: number;
  private readonly baseDelayMs: number;
  private readonly backoffFactor: number;

  constructor(options: RetryOptions) {
    this.maxAttempts = options.maxAttempts;
    this.baseDelayMs = options.baseDelayMs;
    this.backoffFactor = options.backoffFactor ?? 2;
  }

  shouldRetry(attempt: number): boolean {
    return attempt < this.maxAttempts;
  }

  getDelayMs(attempt: number): number {
    return this.baseDelayMs * Math.pow(this.backoffFactor, Math.max(0, attempt - 1));
  }
}
