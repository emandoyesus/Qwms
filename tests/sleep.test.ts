import assert from 'node:assert/strict';
import { sleep } from '../src/utils/sleep';

async function runTest(): Promise<void> {
  await sleep(0);
  assert.throws(() => sleep(-1), /non-negative/);
}

void runTest();
