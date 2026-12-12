export interface MemoryEntry {
  key: string;
  value: unknown;
  updatedAt: number;
}

/**
 * Lightweight key-value memory store scoped to an agent session.
 */
export class AgentMemory {
  private readonly store = new Map<string, MemoryEntry>();

  set(key: string, value: unknown): void {
    this.store.set(key, {
      key,
      value,
      updatedAt: Date.now(),
    });
  }

  get<T = unknown>(key: string): T | undefined {
    return this.store.get(key)?.value as T | undefined;
  }

  has(key: string): boolean {
    return this.store.has(key);
  }

  clear(): void {
    this.store.clear();
  }
}
