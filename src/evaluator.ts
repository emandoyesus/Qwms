import type { AgentResult } from './agent';

export interface EvaluationScore {
  taskId: string;
  passed: boolean;
  score: number;
  notes: string;
}

/**
 * Evaluates agent execution results against basic completion and step-budget criteria.
 */
export class OutputEvaluator {
  evaluate(result: AgentResult, maxExpectedSteps = 5): EvaluationScore {
    const completed = result.status === 'completed';
    const withinBudget = result.stepsExecuted <= maxExpectedSteps;
    const score = completed ? (withinBudget ? 1.0 : 0.7) : 0.0;

    return {
      taskId: result.taskId,
      passed: completed && result.output.trim().length > 0,
      score,
      notes: completed
        ? `Completed in ${result.stepsExecuted} step(s)`
        : 'Task failed to complete',
    };
  }

  evaluateAll(results: AgentResult[], maxExpectedSteps = 5): EvaluationScore[] {
    return results.map((result) => this.evaluate(result, maxExpectedSteps));
  }

  passRate(scores: EvaluationScore[]): number {
    if (scores.length === 0) {
      return 0;
    }
    const passed = scores.filter((score) => score.passed).length;
    return passed / scores.length;
  }

  averageScore(scores: EvaluationScore[]): number {
    if (scores.length === 0) {
      return 0;
    }
    const total = scores.reduce((sum, score) => sum + score.score, 0);
    return total / scores.length;
  }

  allPassed(scores: EvaluationScore[]): boolean {
    return scores.length > 0 && scores.every((score) => score.passed);
  }
}
