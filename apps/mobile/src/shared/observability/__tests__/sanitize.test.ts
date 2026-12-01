import { describe, expect, it } from 'vitest';

import { sanitize, sanitizeHeaders, sanitizeUrl } from '@/shared/observability';

describe('sanitize', () => {
  it('redacts sensitive keys and keeps non-sensitive ones', () => {
    const input = {
      accessToken: 'abc',
      refresh_token: 'def',
      password: 'secret',
      clientSecret: 'ghi',
      email: 'aluno@example.com',
    };
    const result = sanitize(input) as Record<string, unknown>;
    expect(result.accessToken).toBe('***');
    expect(result.refresh_token).toBe('***');
    expect(result.password).toBe('***');
    expect(result.clientSecret).toBe('***');
    expect(result.email).toBe('aluno@example.com');
  });

  it('redacts nested sensitive values', () => {
    const result = sanitize({
      user: { apiKey: 'k', name: 'Ana' },
    }) as { user: { apiKey: unknown; name: string } };
    expect(result.user.apiKey).toBe('***');
    expect(result.user.name).toBe('Ana');
  });

  it('handles arrays', () => {
    const result = sanitize([{ token: 'x', id: 1 }]) as Record<string, unknown>[];
    expect(result[0].token).toBe('***');
    expect(result[0].id).toBe(1);
  });

  it('redacts empty strings to empty', () => {
    const result = sanitize({ token: '' }) as Record<string, unknown>;
    expect(result.token).toBe('');
  });

  it('leaves primitives unchanged', () => {
    expect(sanitize(42)).toBe(42);
    expect(sanitize('plain')).toBe('plain');
    expect(sanitize(null)).toBe(null);
  });
});

describe('sanitizeHeaders', () => {
  it('redacts sensitive headers', () => {
    expect(
      sanitizeHeaders({
        authorization: 'Bearer abc',
        'x-api-key': 'key',
        'content-type': 'application/json',
      }),
    ).toEqual({
      authorization: '***',
      'x-api-key': '***',
      'content-type': 'application/json',
    });
  });

  it('returns empty object for undefined', () => {
    expect(sanitizeHeaders(undefined)).toEqual({});
  });

  it('supports Headers instances', () => {
    const headers = new Headers({
      'set-cookie': 'a=b',
      accept: 'application/json',
    });
    expect(sanitizeHeaders(headers)).toEqual({
      'set-cookie': '***',
      accept: 'application/json',
    });
  });
});

describe('sanitizeUrl', () => {
  it('strips query string', () => {
    expect(sanitizeUrl('https://api.example.com/users?token=abc')).toBe(
      'https://api.example.com/users',
    );
  });

  it('strips credentials', () => {
    expect(sanitizeUrl('https://user:pass@api.example.com/me')).toBe(
      'https://api.example.com/me',
    );
  });

  it('falls back gracefully on invalid url', () => {
    expect(sanitizeUrl('not a url?x=1')).toBe('not a url');
  });
});
