/**
 * Resolves after waiting for the specified duration in milliseconds.
 */
export function sleep(ms: number): Promise<void> {
  if (ms < 0) {
    throw new Error('sleep duration must be non-negative');
  }
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
