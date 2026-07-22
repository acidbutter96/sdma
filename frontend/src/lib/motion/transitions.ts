export const durations = {
  instant: 0.2,
  base: 0.55,
  slow: 0.8,
  slower: 1.15,
  ritual: 1.4,
} as const;

export const easings = {
  standard: [0.22, 1, 0.36, 1],
  atmospheric: [0.16, 1, 0.3, 1],
} as const;

export const viewport = {
  once: true,
  amount: 0.24,
} as const;
