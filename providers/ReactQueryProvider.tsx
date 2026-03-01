"use client";

import {
  QueryClient,
  QueryClientProvider,
  QueryClientConfig,
} from "@tanstack/react-query";
import { ReactNode, useState } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { JWTProvider } from "@/contexts/JWTContext";

interface ReactQueryProviderProps {
  children: ReactNode;
}

// Create a default query client configuration
const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      // Queries will automatically retry up to 3 times in case of failure
      retry: 3,
      // Data will be considered fresh for 5 minutes
      staleTime: 1000 * 60 * 5,
      // Enable refetching data on window focus
      refetchOnWindowFocus: true,
      // Enable refetching data on reconnection
      refetchOnReconnect: true,
    },
    mutations: {
      // Mutations will automatically retry up to 3 times in case of failure
      retry: 3,
    },
  },
};

export const ReactQueryProvider = ({ children }: ReactQueryProviderProps) => {
  const [queryClient] = useState(() => new QueryClient(queryClientConfig));

  return (
    <JWTProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        {process.env.NEXT_PUBLIC_ENABLE_REACT_QUERY_DEVTOOLS === "true" && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </QueryClientProvider>
    </JWTProvider>
  );
};
