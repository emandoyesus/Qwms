import assert from 'node:assert/strict';
import { withTimeout } from '../src/utils/timeout';

async function runTest(): Promise<void> {
  const value = await withTimeout(Promise.resolve('ok'), 100);
  assert.equal(value, 'ok');

  await assert.rejects(() => withTimeout(Promise.resolve('x'), 0), /timeoutMs/);

  await assert.rejects(
    () =>
      withTimeout(
        new Promise<string>((resolve) => {
          setTimeout(() => resolve('late'), 50);
        }),
        5,
      ),
    /timed out/,
  );
}

void runTest();
