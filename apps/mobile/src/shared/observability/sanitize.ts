const SENSITIVE_HEADER_KEYS = [
  'authorization',
  'proxy-authorization',
  'cookie',
  'set-cookie',
  'x-api-key',
  'x-auth-token',
  'x-csrf-token',
  'x-access-token',
];

const SENSITIVE_VALUE_KEYS = [
  'token',
  'access_token',
  'refresh_token',
  'id_token',
  'password',
  'passwd',
  'secret',
  'api_key',
  'apikey',
  'key',
  'authorization',
  'cookie',
  'client_secret',
  'clientSecret',
  'accessToken',
  'refreshToken',
  'session_token',
  'csrf',
];

function isSensitiveKey(key: string): boolean {
  const normalized = key
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return SENSITIVE_VALUE_KEYS.some(
    (candidate) =>
      normalized === candidate.toLowerCase().replace(/[^a-z0-9]/g, ''),
  );
}

function isSensitiveHeader(name: string): boolean {
  const normalized = name.toLowerCase();
  return SENSITIVE_HEADER_KEYS.some(
    (candidate) => normalized === candidate,
  );
}

function redact(value: unknown): unknown {
  if (typeof value === 'string') {
    return value.length > 0 ? '***' : '';
  }
  if (value === null) {
    return null;
  }
  if (typeof value === 'object') {
    return sanitizeObject(value as Record<string, unknown>);
  }
  return '***';
}

function sanitizeObject(input: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (isSensitiveKey(key)) {
      result[key] = redact(value);
    } else if (value && typeof value === 'object') {
      const sanitized = sanitize(value);
      result[key] = sanitized;
    } else {
      result[key] = value;
    }
  }
  return result;
}

export function sanitize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitize(item));
  }
  if (value && typeof value === 'object') {
    return sanitizeObject(value as Record<string, unknown>);
  }
  return value;
}

export function sanitizeHeaders(
  headers: Record<string, string> | Headers | undefined,
): Record<string, string> {
  if (!headers) {
    return {};
  }

  const result: Record<string, string> = {};
  const entries =
    headers instanceof Headers
      ? Array.from(headers.entries())
      : Object.entries(headers);

  for (const [name, value] of entries) {
    if (isSensitiveHeader(name)) {
      result[name] = '***';
    } else {
      result[name] = value;
    }
  }

  return result;
}

export function sanitizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.search) {
      parsed.search = '';
    }
    if (parsed.username) {
      parsed.username = '';
    }
    if (parsed.password) {
      parsed.password = '';
    }
    return parsed.toString();
  } catch {
    return url.split('?')[0] ?? url;
  }
}

export { isSensitiveKey, isSensitiveHeader };
