import type { AgentTask } from './agent';

/**
 * Validates that an AgentTask has a non-empty id, goal, and positive step budget.
 */
export function validateTask(task: AgentTask): void {
  if (!task.id.trim()) {
    throw new Error('AgentTask.id must be a non-empty string');
  }
  if (!task.goal.trim()) {
    throw new Error('AgentTask.goal must be a non-empty string');
  }
  if (task.maxSteps !== undefined && task.maxSteps <= 0) {
    throw new Error('AgentTask.maxSteps must be greater than zero');
  }
}

/**
 * Validates every task in a batch using validateTask.
 */
export function validateTaskBatch(tasks: AgentTask[]): void {
  for (const task of tasks) {
    validateTask(task);
  }
}

/**
 * Returns true when an AgentTask passes validation without throwing.
 */
export function isValidTask(task: AgentTask): boolean {
  try {
    validateTask(task);
    return true;
  } catch {
    return false;
  }
}
