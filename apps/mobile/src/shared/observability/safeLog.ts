/* eslint-disable no-console -- facade consciente; todo log passa pela sanitização */
import { sanitize } from './sanitize';

const SENSITIVE_PATTERNS: RegExp[] = [
  /^eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}$/,
  /^(sk-|pk-|ghp_|gho_|xox[baprs]-|AKIA|AIza)[A-Za-z0-9_-]{8,}/,
  /^[A-Za-z0-9+/]{24,}={0,2}$/,
];

export function isSensitiveValue(value: unknown): boolean {
  if (typeof value !== 'string') {
    return false;
  }
  return SENSITIVE_PATTERNS.some((pattern) => pattern.test(value.trim()));
}

function serialize(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export function safeLog(...args: unknown[]): void {
  const sanitized = args.map((arg) => {
    if (isSensitiveValue(arg)) {
      return '***';
    }
    return sanitize(arg);
  });
  console.info(...sanitized.map((arg) => serialize(arg)));
}
