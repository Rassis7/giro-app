import { afterEach, describe, expect, it, vi } from 'vitest';

import { isSensitiveValue, safeLog } from '@/shared/observability';

describe('isSensitiveValue', () => {
  it('detects JWT tokens', () => {
    const jwt =
      'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    expect(isSensitiveValue(jwt)).toBe(true);
  });

  it('detects provider token prefixes', () => {
    expect(isSensitiveValue('sk-1234567890abcdef')).toBe(true);
    expect(isSensitiveValue('ghp_abcdefghijklmnopqrstuvwx')).toBe(true);
    expect(isSensitiveValue('AKIAIOSFODNN7EXAMPLE')).toBe(true);
    expect(isSensitiveValue('AIzaSyDgLaliNOPEfb9S6VeqnHd2yijHhPw')).toBe(true);
  });

  it('treats plain strings and non-strings as safe markers', () => {
    expect(isSensitiveValue('hello world')).toBe(false);
    expect(isSensitiveValue(42)).toBe(false);
    expect(isSensitiveValue({ token: 'x' })).toBe(false);
    expect(isSensitiveValue(null)).toBe(false);
  });
});

describe('safeLog', () => {
  const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined);

  afterEach(() => {
    infoSpy.mockClear();
  });

  it('redacts sensitive object keys', () => {
    safeLog({ accessToken: 'abc', email: 'ana@example.com' });
    expect(infoSpy).toHaveBeenCalledWith(
      JSON.stringify({ accessToken: '***', email: 'ana@example.com' }),
    );
  });

  it('redacts raw sensitive string values', () => {
    safeLog(
      'token=',
      'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjc2OCJ9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    );
    expect(infoSpy).toHaveBeenCalledWith('token=', '***');
  });

  it('serializes primitives without leaking', () => {
    safeLog('ok');
    expect(infoSpy).toHaveBeenCalledWith('ok');
  });
});
