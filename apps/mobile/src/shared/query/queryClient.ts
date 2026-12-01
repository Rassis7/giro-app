import { QueryClient } from '@tanstack/react-query';

import { observabilityReporter } from '@/shared/observability';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

queryClient.getQueryCache().subscribe((event) => {
  if (event.query.state.status === 'error' && event.query.state.error) {
    const safeContext = {
      queryKey: JSON.stringify(event.query.queryKey),
    };
    observabilityReporter.captureError(event.query.state.error, safeContext);
  }
});
