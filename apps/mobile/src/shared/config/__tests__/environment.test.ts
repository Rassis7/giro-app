import { describe, expect, it } from 'vitest';

import { resolveEnvironment } from '@/shared/config';

describe('resolveEnvironment', () => {
  it.each(['development', 'preview', 'production'] as const)(
    'resolves %s to itself',
    (value) => {
      expect(resolveEnvironment(value)).toBe(value);
    },
  );

  it('falls back to development for undefined', () => {
    expect(resolveEnvironment(undefined)).toBe('development');
  });

  it('falls back to development for invalid values', () => {
    expect(resolveEnvironment('staging')).toBe('development');
    expect(resolveEnvironment('')).toBe('development');
    expect(resolveEnvironment(42)).toBe('development');
    expect(resolveEnvironment(null)).toBe('development');
  });
});