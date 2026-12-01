import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiClient } from '@/shared/api';
import { observabilityReporter } from '@/shared/observability';

describe('api observability instrumentation', () => {
  let api: ApiClient;
  const reportSpy = vi.spyOn(observabilityReporter, 'reportApiRequest');

  beforeEach(() => {
    reportSpy.mockClear();
    api = new ApiClient('http://localhost:3000');
  });

  it('reports successful requests with safe endpoint, method, status and duration', async () => {
    await api.post('/api/v1/auth/logout');

    expect(reportSpy).toHaveBeenCalledTimes(1);
    const report = reportSpy.mock.calls[0][0];
    expect(report.url).toBe('/api/v1/auth/logout');
    expect(report.method).toBe('POST');
    expect(report.status).toBe(204);
    expect(report.ok).toBe(true);
    expect(report.durationMs).toBeGreaterThanOrEqual(0);
  });

  it('reports failed requests with non-ok status and safe endpoint', async () => {
    await expect(api.get('/unknown-endpoint')).rejects.toBeTruthy();

    expect(reportSpy).toHaveBeenCalledTimes(1);
    const report = reportSpy.mock.calls[0][0];
    expect(report.url).toBe('/unknown-endpoint');
    expect(report.status).toBe(404);
    expect(report.ok).toBe(false);
  });

  it('reports network errors', async () => {
    const original = globalThis.fetch;
    globalThis.fetch = (async () => {
      throw new Error('Network down');
    }) as typeof fetch;

    try {
      await expect(api.post('/api/v1/auth/logout')).rejects.toThrow('Network down');
      expect(reportSpy).toHaveBeenCalledTimes(1);
      const report = reportSpy.mock.calls[0][0];
      expect(report.ok).toBe(false);
      expect(report.error).toBeTruthy();
    } finally {
      globalThis.fetch = original;
    }
  });
});

