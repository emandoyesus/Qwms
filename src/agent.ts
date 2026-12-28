export interface AgentTask {
  id: string;
  goal: string;
  maxSteps?: number;
}

export interface AgentResult {
  taskId: string;
  status: 'completed' | 'failed';
  stepsExecuted: number;
  output: string;
}

/**
 * Core agent runner that executes multi-step tasks up to a configured step budget.
 */
export class AgentRunner {
  private readonly defaultMaxSteps: number;

  constructor(defaultMaxSteps = 10) {
    if (defaultMaxSteps <= 0) {
      throw new Error('AgentRunner defaultMaxSteps must be greater than zero');
    }
    this.defaultMaxSteps = defaultMaxSteps;
  }

  getDefaultMaxSteps(): number {
    return this.defaultMaxSteps;
  }

  async run(task: AgentTask): Promise<AgentResult> {
    const maxSteps = task.maxSteps ?? this.defaultMaxSteps;
    let stepsExecuted = 0;

    while (stepsExecuted < maxSteps) {
      stepsExecuted += 1;
      // Placeholder for model reasoning + tool dispatch
      if (stepsExecuted === 1) {
        return {
          taskId: task.id,
          status: 'completed',
          stepsExecuted,
          output: `Processed goal: ${task.goal}`,
        };
      }
    }

    return {
      taskId: task.id,
      status: 'failed',
      stepsExecuted,
      output: 'Exceeded maximum step budget',
    };
  }
}
