import type { AgentResult } from './agent';

export interface ExecutionMetrics {
  totalTasks: number;
  completedTasks: number;
  failedTasks: number;
  totalSteps: number;
}

/**
 * Tracks aggregate execution counts and step usage across agent runs.
 */
export class MetricsCollector {
  private totalTasks = 0;
  private completedTasks = 0;
  private failedTasks = 0;
  private totalSteps = 0;

  record(result: AgentResult): void {
    this.totalTasks += 1;
    this.totalSteps += result.stepsExecuted;
    if (result.status === 'completed') {
      this.completedTasks += 1;
    } else {
      this.failedTasks += 1;
    }
  }

  snapshot(): ExecutionMetrics {
    return {
      totalTasks: this.totalTasks,
      completedTasks: this.completedTasks,
      failedTasks: this.failedTasks,
      totalSteps: this.totalSteps,
    };
  }

  successRate(): number {
    if (this.totalTasks === 0) {
      return 0;
    }
    return this.completedTasks / this.totalTasks;
  }

  failureRate(): number {
    if (this.totalTasks === 0) {
      return 0;
    }
    return this.failedTasks / this.totalTasks;
  }

  hasCompleted(): boolean {
    return this.completedTasks > 0;
  }

  hasFailures(): boolean {
    return this.failedTasks > 0;
  }

  averageSteps(): number {
    if (this.totalTasks === 0) {
      return 0;
    }
    return this.totalSteps / this.totalTasks;
  }

  reset(): void {
    this.totalTasks = 0;
    this.completedTasks = 0;
    this.failedTasks = 0;
    this.totalSteps = 0;
  }
}
