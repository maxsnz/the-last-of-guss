import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { apiClient } from "@/api/client";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      queryFn: async ({ queryKey }) => {
        const url = queryKey[0] as string;
        const res = await apiClient.fetch(url);
        const data = await res.json();

        if (!res.ok) {
          const errorMessage =
            data?.error ||
            data?.message ||
            `Request failed with status ${res.status}`;
          throw new Error(errorMessage);
        }

        if (data?.error) {
          throw new Error(data.error);
        }

        return data;
      },
    },
  },
});

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
