import { AgentRunner, type AgentResult, type AgentTask } from './agent';
import { TaskQueue, type TaskPriority } from './queue';

export interface WorkflowStep {
  task: AgentTask;
  priority?: TaskPriority;
}

/**
 * Coordinates queued agent tasks and executes them sequentially via AgentRunner.
 */
export class WorkflowEngine {
  private readonly runner: AgentRunner;
  private readonly queue: TaskQueue;

  constructor(runner = new AgentRunner(), queue = new TaskQueue()) {
    this.runner = runner;
    this.queue = queue;
  }

  enqueueSteps(steps: WorkflowStep[]): void {
    for (const step of steps) {
      this.queue.enqueue(step.task, step.priority ?? 'normal');
    }
  }

  enqueueStep(step: WorkflowStep): void {
    this.queue.enqueue(step.task, step.priority ?? 'normal');
  }

  pendingCount(): number {
    return this.queue.size();
  }

  isEmpty(): boolean {
    return this.queue.isEmpty();
  }

  clearQueue(): void {
    this.queue.clear();
  }

  async runNext(): Promise<AgentResult | undefined> {
    const next = this.queue.dequeue();
    if (!next) {
      return undefined;
    }
    return this.runner.run(next.task);
  }

  async runAll(): Promise<AgentResult[]> {
    const results: AgentResult[] = [];
    while (this.queue.size() > 0) {
      const next = this.queue.dequeue();
      if (!next) {
        break;
      }
      const result = await this.runner.run(next.task);
      results.push(result);
    }
    return results;
  }
}
