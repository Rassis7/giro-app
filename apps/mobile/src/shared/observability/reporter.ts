import { captureException, instrumentApiError } from './sentry';

export interface RequestReport {
  method: string;
  url: string;
  status: number;
  durationMs: number;
  ok: boolean;
  error?: unknown;
}

export interface ObservabilityReporter {
  captureError(error: unknown, context?: Record<string, unknown>): void;
  reportApiRequest(report: RequestReport): void;
}

export const observabilityReporter: ObservabilityReporter = {
  captureError(error, context) {
    captureException(error, context);
  },
  reportApiRequest({ method, url, status, durationMs, ok, error }) {
    if (ok) {
      return;
    }
    instrumentApiError(
      error ?? `Request failed: ${method} ${url}`,
      `${method} ${url}`,
      status,
      durationMs,
    );
  },
};
