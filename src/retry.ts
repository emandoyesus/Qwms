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
    this.maxAttempts = options.maxAttempts;
    this.baseDelayMs = options.baseDelayMs;
    this.backoffFactor = options.backoffFactor ?? 2;
    this.maxDelayMs = options.maxDelayMs;
  }

  shouldRetry(attempt: number): boolean {
    return attempt < this.maxAttempts;
  }

  getDelayMs(attempt: number): number {
    const delay = this.baseDelayMs * Math.pow(this.backoffFactor, Math.max(0, attempt - 1));
    return this.maxDelayMs !== undefined ? Math.min(delay, this.maxDelayMs) : delay;
  }
}
