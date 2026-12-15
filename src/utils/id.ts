let counter = 0;

/**
 * Generates a deterministic-prefix unique task identifier.
 */
export function generateTaskId(prefix = 'task'): string {
  counter += 1;
  return `${prefix}-${Date.now()}-${counter}`;
}
