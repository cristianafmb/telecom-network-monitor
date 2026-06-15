// src/components/FilterSidebar.tsx
'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Select from './ui/Select';
import Card from './ui/Card';

export default function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Função cirúrgica para atualizar os parâmetros da URL sem recarregar a página
  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    
    // Atualiza a URL mantendo o estado anterior
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Card as="aside" className="w-full lg:w-64 space-y-5 h-fit">
      <div>
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Data Filters</h2>
        <p className="text-xs text-gray-400 mt-0.5">Refine infrastructure telemetry</p>
      </div>

      <hr className="border-gray-100" />

      <div className="space-y-4">
        <Select
          label="Region"
          value={searchParams.get('region') || 'all'}
          onChange={(e) => handleFilterChange('region', e.target.value)}
          options={[
            { value: 'all', label: 'All Regions' },
            { value: 'Aveiro', label: 'Aveiro' },
            { value: 'Porto', label: 'Porto' },
            { value: 'Lisboa', label: 'Lisboa' },
          ]}
        />

        <Select
          label="System Status"
          value={searchParams.get('status') || 'all'}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: 'active', label: 'Active' },
            { value: 'warning', label: 'Warning' },
            { value: 'offline', label: 'Critical / Offline' },
          ]}
        />

        <Select
          label="Device Type"
          value={searchParams.get('type') || 'all'}
          onChange={(e) => handleFilterChange('type', e.target.value)}
          options={[
            { value: 'all', label: 'All Equipment' },
            { value: 'Gateway', label: 'Gateway' },
            { value: 'Telemetry Module', label: 'Telemetry Module' },
            { value: 'Router', label: 'Router' },
          ]}
        />
      </div>

      {searchParams.toString() && (
        <button
          onClick={() => router.push(pathname)}
          className="w-full text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 py-2 rounded-lg transition-colors"
        >
          Clear Active Filters
        </button>
      )}
    </Card>
  );
}