# Architecture

`Qwms` separates task scheduling, agent execution, and workflow coordination:

- `AgentRunner`: executes individual `AgentTask` goals within a step budget.
- `TaskQueue`: orders pending tasks by priority and enqueue timestamp.
- `WorkflowEngine`: drains the queue and collects `AgentResult` outputs.

## Utilities

- `src/utils/id.ts`: generates unique task IDs with a resettable sequence counter.
- `src/utils/timeout.ts`: wraps async operations with a timeout guard.
- `src/utils/sleep.ts`: provides a promise-based delay helper.
- `src/utils/math.ts`: provides numeric clamping utilities.
- `src/utils/string.ts`: provides string truncation helpers.
