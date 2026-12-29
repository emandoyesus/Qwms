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
  const config: QwmsConfig = {
    ...DEFAULT_CONFIG,
    ...overrides,
  };
  if (config.defaultMaxSteps <= 0) {
    throw new Error('QwmsConfig.defaultMaxSteps must be greater than zero');
  }
  if (config.maxQueueSize <= 0) {
    throw new Error('QwmsConfig.maxQueueSize must be greater than zero');
  }
  return config;
}

/**
 * Returns true if the provided QwmsConfig has valid numeric limits.
 */
export function isValidConfig(config: QwmsConfig): boolean {
  return config.defaultMaxSteps > 0 && config.maxQueueSize > 0;
}
