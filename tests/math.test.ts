import assert from 'node:assert/strict';
import { clamp } from '../src/utils/math';

function runTest(): void {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(25, 0, 10), 10);
  assert.throws(() => clamp(1, 10, 0), /min must be less than or equal to max/);
}

runTest();
