import assert from 'node:assert/strict';
import { OutputEvaluator } from '../src/evaluator';

function runTest(): void {
  const evaluator = new OutputEvaluator();

  const fast = evaluator.evaluate({
    taskId: 't1',
    status: 'completed',
    stepsExecuted: 2,
    output: 'done',
  });
  assert.equal(fast.passed, true);
  assert.equal(fast.score, 1.0);

  const failed = evaluator.evaluate({
    taskId: 't2',
    status: 'failed',
    stepsExecuted: 10,
    output: '',
  });
  assert.equal(failed.passed, false);
  assert.equal(failed.score, 0.0);

  const batch = evaluator.evaluateAll([
    { taskId: 't3', status: 'completed', stepsExecuted: 6, output: 'ok' },
  ]);
  assert.equal(batch.length, 1);
  assert.equal(batch[0]?.score, 0.7);
}

runTest();
