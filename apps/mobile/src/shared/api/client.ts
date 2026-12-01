import { Platform } from 'react-native';

import { observabilityReporter } from '@/shared/observability';

import { ApiError } from './errors';
import type { ApiRequestOptions, TokenProvider } from './types';

export class ApiClient {
  private readonly baseUrl: string;
  private readonly tokenProvider?: TokenProvider;

  constructor(baseUrl: string, tokenProvider?: TokenProvider) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.tokenProvider = tokenProvider;
  }

  private reportRequest(
    method: string,
    url: string,
    status: number,
    durationMs: number,
    ok: boolean,
    error?: unknown,
  ): void {
    const safeUrl = url
      .replace(this.baseUrl, '')
      .split('?')[0] ?? url;
    observabilityReporter.reportApiRequest({
      method,
      url: safeUrl,
      status,
      durationMs,
      ok,
      error,
    });
  }

  async get<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: 'GET' });
  }

  async post<T>(path: string, body?: unknown, options: ApiRequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: 'POST', body });
  }

  async put<T>(path: string, body?: unknown, options: ApiRequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: 'PUT', body });
  }

  async patch<T>(path: string, body?: unknown, options: ApiRequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: 'PATCH', body });
  }

  async delete<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: 'DELETE' });
  }

  async request<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
    return this.performRequest<T>(path, options, true);
  }

  private async performRequest<T>(
    path: string,
    options: ApiRequestOptions,
    allowRetry: boolean,
  ): Promise<T> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const accessToken = options.skipAuthHeader
      ? null
      : await this.tokenProvider?.getAccessToken();
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    const init: RequestInit = {
      method: options.method ?? 'GET',
      headers,
      body: options.body != null ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    };

    if (Platform.OS === 'web') {
      init.credentials = 'include';
    }

    const startedAt = performance.now();
    const url = `${this.baseUrl}${path}`;

    let response: Response;
    try {
      response = await fetch(url, init);
    } catch (error) {
      const durationMs = performance.now() - startedAt;
      this.reportRequest(
        init.method ?? 'GET',
        url,
        0,
        durationMs,
        false,
        error,
      );
      throw error;
    }

    const durationMs = performance.now() - startedAt;
    this.reportRequest(
      init.method ?? 'GET',
      url,
      response.status,
      durationMs,
      response.ok,
    );

    if (
      response.status === 401 &&
      allowRetry &&
      this.tokenProvider &&
      options.skipAuthRetry !== true
    ) {
      const refreshed = await this.tokenProvider.refreshAccessToken();
      if (refreshed) {
        return this.performRequest<T>(path, options, false);
      }
    }

    if (!response.ok) {
      throw await this.normalizeError(response);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }

  private async normalizeError(response: Response): Promise<ApiError> {
    const fallbackMessage = `Request failed with status ${response.status}`;
    let payload: unknown;

    try {
      payload = await response.json();
    } catch {
      return new ApiError(fallbackMessage, response.status);
    }

    let message = fallbackMessage;
    let code: string | undefined;

    if (payload && typeof payload === 'object') {
      const record = payload as Record<string, unknown>;
      if (typeof record.message === 'string') {
        message = record.message;
      }
      if (typeof record.code === 'string') {
        code = record.code;
      }
    }

    return new ApiError(message, response.status, { code, payload });
  }
}
