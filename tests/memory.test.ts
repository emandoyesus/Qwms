import assert from 'node:assert/strict';
import { AgentMemory } from '../src/memory';

function runTest(): void {
  const memory = new AgentMemory();
  assert.equal(memory.size(), 0);
  assert.deepEqual(memory.entries(), []);

  memory.set('user', 'alice');
  memory.set('steps', 3);

  assert.equal(memory.has('user'), true);
  assert.equal(memory.get<string>('user'), 'alice');
  assert.equal(memory.get<number>('steps'), 3);
  assert.equal(memory.size(), 2);
  assert.deepEqual(memory.keys(), ['user', 'steps']);
  assert.equal(memory.entries().length, 2);

  assert.equal(memory.delete('user'), true);
  assert.equal(memory.has('user'), false);
  assert.equal(memory.size(), 1);

  memory.clear();
  assert.equal(memory.size(), 0);
}

runTest();
