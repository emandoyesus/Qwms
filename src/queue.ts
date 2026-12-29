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
  private readonly maxSize?: number;

  constructor(maxSize?: number) {
    if (maxSize !== undefined && maxSize <= 0) {
      throw new Error('TaskQueue maxSize must be greater than zero');
    }
    this.maxSize = maxSize;
  }

  enqueue(task: AgentTask, priority: TaskPriority = 'normal'): void {
    if (this.maxSize !== undefined && this.items.length >= this.maxSize) {
      throw new Error(`TaskQueue capacity exceeded (maxSize=${this.maxSize})`);
    }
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

  peek(): QueuedTask | undefined {
    return this.items[0];
  }

  clear(): void {
    this.items = [];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  isFull(): boolean {
    return this.maxSize !== undefined && this.items.length >= this.maxSize;
  }

  getMaxSize(): number | undefined {
    return this.maxSize;
  }

  toArray(): QueuedTask[] {
    return [...this.items];
  }

  countByPriority(priority: TaskPriority): number {
    return this.items.filter((item) => item.priority === priority).length;
  }

  size(): number {
    return this.items.length;
  }
}
