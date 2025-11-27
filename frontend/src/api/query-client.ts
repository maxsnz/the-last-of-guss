import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./errors";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (except 401, which is handled by apiClient)
        if (error instanceof ApiError) {
          if (error.status >= 400 && error.status < 500) {
            return false;
          }
        }
        return failureCount < 2;
      },
    },
    mutations: {
      retry: false, // Mutations usually don't retry
    },
  },
});

// Global error handling via query cache
queryClient.getQueryCache().subscribe((event) => {
  if (event?.type === "updated" && event.query.state.error) {
    console.error("Query error:", event.query.state.error);
    // Can add Sentry, logging service, etc.
  }
});

// Global error handling via mutation cache
queryClient.getMutationCache().subscribe((event) => {
  if (event?.type === "updated" && event.mutation.state.error) {
    console.error("Mutation error:", event.mutation.state.error);
  }
});
