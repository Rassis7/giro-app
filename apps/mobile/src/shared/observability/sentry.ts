import * as Sentry from '@sentry/react-native';
import type { ReactElement } from 'react';

import { config } from '@/shared/config';

import { sanitize, sanitizeHeaders } from './sanitize';

function tracesSampleRateFor(env: string): number {
  switch (env) {
    case 'production':
      return 0.1;
    case 'preview':
      return 0.2;
    default:
      return 1.0;
  }
}

export function initSentry(): void {
  const dsn = config.sentry.dsn;
  if (!dsn) {
    return;
  }

  Sentry.init({
    dsn,
    environment: config.env,
    release: `${config.app.name}@${config.app.version}+${config.app.buildNumber}`,
    tracesSampleRate: tracesSampleRateFor(config.env),
    beforeSend(event) {
      event.extra = sanitize(event.extra) as typeof event.extra;
      event.contexts = sanitize(event.contexts) as typeof event.contexts;
      return event;
    },
    beforeBreadcrumb(breadcrumb) {
      if (breadcrumb.data) {
        breadcrumb.data = sanitize(breadcrumb.data) as typeof breadcrumb.data;
      }
      return breadcrumb;
    },
  });
}

export function wrapApp(Component: () => ReactElement): React.ComponentType {
  return Sentry.wrap(Component);
}

export function captureException(error: unknown, context?: Record<string, unknown>): void {
  if (!config.sentry.dsn) {
    return;
  }
  Sentry.captureException(error, context ? { extra: sanitize(context) as Record<string, unknown> } : undefined);
}

export function addBreadcrumb(
  message: string,
  data?: Record<string, unknown>,
): void {
  if (!config.sentry.dsn) {
    return;
  }
  Sentry.addBreadcrumb({ message, data: sanitize(data) as Record<string, unknown> | undefined });
}

export function instrumentApiError(
  error: unknown,
  endpoint: string,
  status: number,
  durationMs: number,
  headers?: Record<string, string> | Headers,
  context?: Record<string, unknown>,
): void {
  if (!config.sentry.dsn) {
    return;
  }
  Sentry.captureException(error, {
    tags: {
      endpoint: String(sanitize(endpoint)),
      status: String(status),
    },
    extra: {
      durationMs,
      headers: sanitizeHeaders(headers),
      context: sanitize(context),
    },
  });
}

export const sentry = Sentry;
