// src/app/page.tsx
import MetricsGrid from '../components/MetricsGrid';
import FilterSidebar from '../components/FilterSidebar';
import { Suspense } from 'react';
import DeviceTable from '../components/DeviceTable';

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 min-h-screen">
      {/* Header */}
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Infrastructure Control Center</h1>
        <p className="text-sm text-gray-500 mt-1">Real-time system health and device connectivity tracking.</p>
      </div>

      {/* Metrics Section */}
      <MetricsGrid />

      {/* Main Content Workspace */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* 2. Filtros e Tabela isolados em Suspense para evitar quebras de hidratação */}
        <Suspense fallback={<div className="p-4 text-center">Loading interface pipelines...</div>}>
          <aside className="w-full md:w-64 shrink-0">
            <FilterSidebar />
          </aside>

          <div className="flex-1 w-full">
            <DeviceTable />
          </div>
        </Suspense>
      </div>
    </main >
  );
}