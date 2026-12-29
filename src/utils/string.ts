/**
 * Truncates a string to maxLength characters, appending an ellipsis if shortened.
 */
export function truncate(value: string, maxLength: number): string {
  if (maxLength < 0) {
    throw new Error('truncate maxLength must be non-negative');
  }
  if (value.length <= maxLength) {
    return value;
  }
  if (maxLength <= 3) {
    return value.slice(0, maxLength);
  }
  return `${value.slice(0, maxLength - 3)}...`;
}
