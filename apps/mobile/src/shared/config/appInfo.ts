import Constants from 'expo-constants';

export interface AppInfo {
  name: string;
  version: string;
  buildNumber: string;
  runtimeVersion?: string;
  identifier?: string;
  scheme?: string;
}

function readRuntimeVersion(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function readScheme(value: string | string[] | undefined): string | undefined {
  if (typeof value === 'string') {
    return value;
  }
  return value?.[0];
}

export function getAppInfo(): AppInfo {
  const expoConfig = Constants.expoConfig;

  return {
    name: expoConfig?.name ?? 'mobile',
    version: expoConfig?.version ?? '1.0.0',
    buildNumber:
      expoConfig?.ios?.buildNumber ??
      String(expoConfig?.android?.versionCode ?? '1'),
    runtimeVersion: readRuntimeVersion(expoConfig?.runtimeVersion),
    identifier: expoConfig?.ios?.bundleIdentifier ?? expoConfig?.android?.package,
    scheme: readScheme(expoConfig?.scheme),
  };
}