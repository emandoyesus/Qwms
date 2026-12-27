import assert from 'node:assert/strict';
import { createConfig, DEFAULT_CONFIG } from '../src/config';

function runTest(): void {
  const defaults = createConfig();
  assert.deepEqual(defaults, DEFAULT_CONFIG);

  const custom = createConfig({ defaultMaxSteps: 20, enableEvaluation: false });
  assert.equal(custom.defaultMaxSteps, 20);
  assert.equal(custom.maxQueueSize, DEFAULT_CONFIG.maxQueueSize);
  assert.equal(custom.enableEvaluation, false);

  assert.throws(() => createConfig({ defaultMaxSteps: 0 }), /defaultMaxSteps/);
  assert.throws(() => createConfig({ maxQueueSize: -5 }), /maxQueueSize/);
}

runTest();
