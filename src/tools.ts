export interface AgentTool<TInput = unknown, TOutput = unknown> {
  name: string;
  description: string;
  execute(input: TInput): Promise<TOutput>;
}

/**
 * Registry for looking up and invoking tools exposed to an agent.
 */
export class ToolRegistry {
  private readonly tools = new Map<string, AgentTool>();

  register(tool: AgentTool): void {
    this.tools.set(tool.name, tool);
  }

  get(name: string): AgentTool | undefined {
    return this.tools.get(name);
  }

  has(name: string): boolean {
    return this.tools.has(name);
  }

  unregister(name: string): boolean {
    return this.tools.delete(name);
  }

  listNames(): string[] {
    return Array.from(this.tools.keys());
  }

  listTools(): AgentTool[] {
    return Array.from(this.tools.values());
  }

  count(): number {
    return this.tools.size;
  }

  clear(): void {
    this.tools.clear();
  }

  async invoke<TInput = unknown, TOutput = unknown>(name: string, input: TInput): Promise<TOutput> {
    const tool = this.tools.get(name);
    if (!tool) {
      throw new Error(`Tool not found: ${name}`);
    }
    return (await tool.execute(input)) as TOutput;
  }
}
