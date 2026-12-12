export interface QwmsConfig {
  defaultMaxSteps: number;
  maxQueueSize: number;
  enableEvaluation: boolean;
}

export const DEFAULT_CONFIG: QwmsConfig = {
  defaultMaxSteps: 10,
  maxQueueSize: 1000,
  enableEvaluation: true,
};

/**
 * Merges partial overrides into the default Qwms runtime configuration.
 */
export function createConfig(overrides: Partial<QwmsConfig> = {}): QwmsConfig {
  return {
    ...DEFAULT_CONFIG,
    ...overrides,
  };
}
