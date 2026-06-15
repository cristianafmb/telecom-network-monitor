// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers'; // Importa o provider que criámos

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Telecom & Device Connectivity Monitor',
  description: 'Enterprise-grade real-time telemetry dashboard for network infrastructure monitoring.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-gray-50 text-gray-900">
      <body className={`${inter.className} h-full`} suppressHydrationWarning>
        {/* Envolvemos os filhos da aplicação com o Provider do React Query */}
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}