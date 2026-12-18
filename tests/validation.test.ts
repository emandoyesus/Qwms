import assert from 'node:assert/strict';
import { validateTask } from '../src/validation';

function runTest(): void {
  validateTask({ id: 'task-1', goal: 'Run diagnostics', maxSteps: 5 });

  assert.throws(() => validateTask({ id: ' ', goal: 'Valid goal' }), /id/);
  assert.throws(() => validateTask({ id: 'task-2', goal: '' }), /goal/);
  assert.throws(() => validateTask({ id: 'task-3', goal: 'Valid goal', maxSteps: 0 }), /maxSteps/);
}

runTest();
