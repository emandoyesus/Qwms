import assert from 'node:assert/strict';
import { TaskQueue } from '../src/queue';

function runTest(): void {
  const queue = new TaskQueue();
  queue.enqueue({ id: 'low-1', goal: 'Low priority' }, 'low');
  queue.enqueue({ id: 'high-1', goal: 'High priority' }, 'high');

  const first = queue.dequeue();
  assert.equal(first?.task.id, 'high-1');
  assert.equal(queue.size(), 1);
}

runTest();
