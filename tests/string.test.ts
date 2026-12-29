import assert from 'node:assert/strict';
import { truncate } from '../src/utils/string';

function runTest(): void {
  assert.equal(truncate('hello', 10), 'hello');
  assert.equal(truncate('hello world', 8), 'hello...');
  assert.equal(truncate('abcdef', 3), 'abc');
  assert.equal(truncate('abcdef', 0), '');
  assert.throws(() => truncate('abc', -1), /non-negative/);
}

runTest();
