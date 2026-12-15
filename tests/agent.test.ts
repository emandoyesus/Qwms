import assert from 'node:assert/strict';
import { AgentRunner } from '../src/agent';

async function runTest(): Promise<void> {
  const runner = new AgentRunner(3);
  const result = await runner.run({ id: 't1', goal: 'Smoke test' });
  assert.equal(result.status, 'completed');
  assert.equal(result.taskId, 't1');
}

void runTest();
