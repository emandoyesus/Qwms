import assert from 'node:assert/strict';
import { MetricsCollector } from '../src/metrics';

function runTest(): void {
  const collector = new MetricsCollector();
  assert.equal(collector.successRate(), 0);

  collector.record({ taskId: 't1', status: 'completed', stepsExecuted: 2, output: 'ok' });
  collector.record({ taskId: 't2', status: 'failed', stepsExecuted: 5, output: 'err' });

  const snapshot = collector.snapshot();
  assert.equal(snapshot.totalTasks, 2);
  assert.equal(snapshot.completedTasks, 1);
  assert.equal(snapshot.failedTasks, 1);
  assert.equal(snapshot.totalSteps, 7);
  assert.equal(collector.successRate(), 0.5);

  collector.reset();
  assert.equal(collector.snapshot().totalTasks, 0);
}

runTest();
