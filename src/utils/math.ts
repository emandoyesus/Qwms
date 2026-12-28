/**
 * Clamps a numeric value to the inclusive [min, max] range.
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new Error('clamp min must be less than or equal to max');
  }
  return Math.min(Math.max(value, min), max);
}
