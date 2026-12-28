import assert from 'node:assert/strict';
import { generateTaskId, getIdCounter, resetIdCounter } from '../src/utils/id';

function runTest(): void {
  resetIdCounter();
  assert.equal(getIdCounter(), 0);

  const first = generateTaskId('job');
  assert.equal(getIdCounter(), 1);
  assert.equal(first.startsWith('job-'), true);
  assert.equal(first.endsWith('-1'), true);

  const second = generateTaskId();
  assert.equal(getIdCounter(), 2);
  assert.equal(second.startsWith('task-'), true);
  assert.equal(second.endsWith('-2'), true);

  resetIdCounter();
  assert.equal(getIdCounter(), 0);
}

runTest();
