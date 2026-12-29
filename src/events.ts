export type AgentEventType = 'task:queued' | 'task:started' | 'task:completed' | 'task:failed';

export type AgentEventListener = (payload: { taskId: string; timestamp: number }) => void;

/**
 * Minimal pub/sub event bus for observing agent task lifecycle transitions.
 */
export class AgentEventBus {
  private readonly listeners = new Map<AgentEventType, Set<AgentEventListener>>();

  on(event: AgentEventType, listener: AgentEventListener): void {
    const group = this.listeners.get(event) ?? new Set<AgentEventListener>();
    group.add(listener);
    this.listeners.set(event, group);
  }

  off(event: AgentEventType, listener: AgentEventListener): void {
    const group = this.listeners.get(event);
    if (!group) {
      return;
    }
    group.delete(listener);
    if (group.size === 0) {
      this.listeners.delete(event);
    }
  }

  clear(): void {
    this.listeners.clear();
  }

  listenerCount(event: AgentEventType): number {
    return this.listeners.get(event)?.size ?? 0;
  }

  hasListeners(event: AgentEventType): boolean {
    return this.listenerCount(event) > 0;
  }

  eventNames(): AgentEventType[] {
    return Array.from(this.listeners.keys());
  }

  totalListenerCount(): number {
    let total = 0;
    for (const group of this.listeners.values()) {
      total += group.size;
    }
    return total;
  }

  emit(event: AgentEventType, taskId: string): void {
    const group = this.listeners.get(event);
    if (!group) {
      return;
    }
    const payload = { taskId, timestamp: Date.now() };
    for (const listener of group) {
      listener(payload);
    }
  }
}
