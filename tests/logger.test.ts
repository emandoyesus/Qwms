import assert from 'node:assert/strict';
import { Logger } from '../src/logger';

function runTest(): void {
  const logger = new Logger('warn');
  assert.equal(logger.getMinLevel(), 'warn');

  const debugRecord = logger.debug('ignored debug message');
  assert.equal(debugRecord.level, 'debug');
  assert.equal(debugRecord.message, 'ignored debug message');

  const warnRecord = logger.warn('disk space low', { percent: 90 });
  assert.equal(warnRecord.level, 'warn');
  assert.deepEqual(warnRecord.context, { percent: 90 });

  const errorRecord = logger.error('task failed');
  assert.equal(errorRecord.level, 'error');
  assert.equal(typeof errorRecord.timestamp, 'string');
}

runTest();
