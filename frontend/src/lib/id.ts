export function createMockOrderCode(): string {
  return `SDMA-${Date.now()}`;
}

export function createMockId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
