export type AppEnvironment = 'development' | 'preview' | 'production';

const ENVIRONMENTS: readonly AppEnvironment[] = ['development', 'preview', 'production'];

function isAppEnvironment(value: unknown): value is AppEnvironment {
  return ENVIRONMENTS.includes(value as AppEnvironment);
}

export function resolveEnvironment(value: unknown): AppEnvironment {
  return isAppEnvironment(value) ? value : 'development';
}