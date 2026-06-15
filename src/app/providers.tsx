// src/app/providers.tsx
'use client'; // <-- Crucial: Indica ao Next.js que este componente corre no cliente

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, ReactNode } from 'react';

export default function Providers({ children }: { children: ReactNode }) {
  // Criamos o QueryClient dentro de um estado para garantir que cada utilizador/aba 
  // tem a sua própria instância isolada de cache e não partilha dados entre pedidos do servidor
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Boas práticas de Engenharia:
            refetchOnWindowFocus: false, // Evita re-fetch sempre que o utilizador muda de aba
            retry: 2,                    // Se a API falhar, tenta mais 2 vezes antes de dar erro
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}