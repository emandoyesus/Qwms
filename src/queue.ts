import type { AgentTask } from './agent';

export type TaskPriority = 'low' | 'normal' | 'high';

export interface QueuedTask {
  task: AgentTask;
  priority: TaskPriority;
  enqueuedAt: number;
}

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 3,
  normal: 2,
  low: 1,
};

/**
 * In-memory priority queue for scheduling AgentTask execution.
 */
export class TaskQueue {
  private items: QueuedTask[] = [];

  enqueue(task: AgentTask, priority: TaskPriority = 'normal'): void {
    this.items.push({
      task,
      priority,
      enqueuedAt: Date.now(),
    });
    this.items.sort((a, b) => {
      const weightDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      return weightDiff !== 0 ? weightDiff : a.enqueuedAt - b.enqueuedAt;
    });
  }

  dequeue(): QueuedTask | undefined {
    return this.items.shift();
  }

  size(): number {
    return this.items.length;
  }
}
