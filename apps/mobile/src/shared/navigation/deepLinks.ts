import * as Linking from 'expo-linking';
import { useEffect, useState } from 'react';
import { router, type Href } from 'expo-router';

export interface DeepLinkAction {
  route: Href;
  params?: Record<string, string>;
}

export interface ParsedDeepLink {
  path: string;
  params: Record<string, string>;
  action: DeepLinkAction | null;
}

function buildAction(path: string, params: Record<string, string>): DeepLinkAction | null {
  if (path === '/' || path === '') {
    return { route: '/' };
  }

  if (path === '/login') {
    return { route: '/login' };
  }

  if (path === '/settings') {
    return { route: '/settings' };
  }

  return null;
}

export function parseDeepLink(url: string): ParsedDeepLink {
  const parsed = Linking.parse(url);

  const path = parsed.path ?? '';
  const params: Record<string, string> = {};

  if (parsed.queryParams) {
    for (const [key, value] of Object.entries(parsed.queryParams)) {
      if (typeof value === 'string') {
        params[key] = value;
      }
    }
  }

  return {
    path,
    params,
    action: buildAction(path, params),
  };
}

export function useDeepLink() {
  const [lastUrl, setLastUrl] = useState<string | null>(null);

  useEffect(() => {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      setLastUrl(url);
    });

    Linking.getInitialURL().then((initialUrl) => {
      if (initialUrl) {
        setLastUrl(initialUrl);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!lastUrl) {
      return;
    }

    const { action } = parseDeepLink(lastUrl);

    if (action && router) {
      router.push(action.route);
    }
  }, [lastUrl]);

  return { lastUrl };
}
