import assert from 'node:assert/strict';
import { WorkflowEngine } from '../src/workflow';

async function runTest(): Promise<void> {
  const engine = new WorkflowEngine();
  assert.equal(engine.isEmpty(), true);
  assert.equal(engine.pendingCount(), 0);

  engine.enqueueSteps([
    { task: { id: 'low-1', goal: 'Low priority task' }, priority: 'low' },
    { task: { id: 'high-1', goal: 'High priority task' }, priority: 'high' },
  ]);

  assert.equal(engine.isEmpty(), false);
  assert.equal(engine.pendingCount(), 2);

  const results = await engine.runAll();
  assert.equal(results.length, 2);
  assert.equal(results[0]?.taskId, 'high-1');
  assert.equal(results[1]?.taskId, 'low-1');
  assert.equal(engine.isEmpty(), true);

  engine.enqueueSteps([{ task: { id: 'tmp-1', goal: 'Temporary task' } }]);
  engine.clearQueue();
  assert.equal(engine.pendingCount(), 0);
}

void runTest();
