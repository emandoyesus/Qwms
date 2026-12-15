# Architecture

`Qwms` separates task scheduling, agent execution, and workflow coordination:

- `AgentRunner`: executes individual `AgentTask` goals within a step budget.
- `TaskQueue`: orders pending tasks by priority and enqueue timestamp.
- `WorkflowEngine`: drains the queue and collects `AgentResult` outputs.
