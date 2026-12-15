# Usage Examples

```ts
import { WorkflowEngine } from '../src/workflow';

const engine = new WorkflowEngine();
engine.enqueueSteps([
  { task: { id: 'task-1', goal: 'Summarize input context' }, priority: 'high' },
  { task: { id: 'task-2', goal: 'Validate output format' }, priority: 'normal' },
]);

const results = await engine.runAll();
console.log(results);
```
