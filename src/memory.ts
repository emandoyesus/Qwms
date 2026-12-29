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

  getEntry(key: string): MemoryEntry | undefined {
    return this.store.get(key);
  }

  has(key: string): boolean {
    return this.store.has(key);
  }

  delete(key: string): boolean {
    return this.store.delete(key);
  }

  keys(): string[] {
    return Array.from(this.store.keys());
  }

  entries(): MemoryEntry[] {
    return Array.from(this.store.values());
  }

  values(): unknown[] {
    return this.entries().map((entry) => entry.value);
  }

  size(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }
}
