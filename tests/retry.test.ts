import assert from 'node:assert/strict';
import { RetryPolicy } from '../src/retry';

function runTest(): void {
  const policy = new RetryPolicy({ maxAttempts: 3, baseDelayMs: 100, backoffFactor: 2 });

  assert.equal(policy.shouldRetry(1), true);
  assert.equal(policy.shouldRetry(2), true);
  assert.equal(policy.shouldRetry(3), false);

  assert.equal(policy.getDelayMs(1), 100);
  assert.equal(policy.getDelayMs(2), 200);
  assert.equal(policy.getDelayMs(3), 400);
}

runTest();
