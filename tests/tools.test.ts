import assert from 'node:assert/strict';
import { ToolRegistry } from '../src/tools';

async function runTest(): Promise<void> {
  const registry = new ToolRegistry();
  registry.register({
    name: 'echo',
    description: 'Echoes input text',
    execute: async (input: unknown) => input,
  });

  assert.equal(registry.has('echo'), true);
  assert.deepEqual(registry.listNames(), ['echo']);

  const tool = registry.get('echo');
  assert.ok(tool);
  assert.equal(await tool.execute('hello'), 'hello');

  assert.equal(registry.unregister('echo'), true);
  assert.equal(registry.has('echo'), false);
}

void runTest();
