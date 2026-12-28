let counter = 0;

/**
 * Generates a deterministic-prefix unique task identifier.
 */
export function generateTaskId(prefix = 'task'): string {
  counter += 1;
  return `${prefix}-${Date.now()}-${counter}`;
}

/**
 * Resets the internal task ID sequence counter (useful in tests).
 */
export function resetIdCounter(): void {
  counter = 0;
}

/**
 * Returns the current task ID sequence counter value.
 */
export function getIdCounter(): number {
  return counter;
}
