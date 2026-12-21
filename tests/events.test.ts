import assert from 'node:assert/strict';
import { AgentEventBus } from '../src/events';

function runTest(): void {
  const bus = new AgentEventBus();
  const seen: string[] = [];

  const listener = (payload: { taskId: string; timestamp: number }) => {
    seen.push(payload.taskId);
  };

  bus.on('task:started', listener);
  assert.equal(bus.listenerCount('task:started'), 1);

  bus.emit('task:started', 'task-1');
  assert.deepEqual(seen, ['task-1']);

  bus.off('task:started', listener);
  assert.equal(bus.listenerCount('task:started'), 0);

  bus.emit('task:started', 'task-2');
  assert.deepEqual(seen, ['task-1']);

  bus.on('task:completed', listener);
  bus.clear();
  assert.equal(bus.listenerCount('task:completed'), 0);
}

runTest();
