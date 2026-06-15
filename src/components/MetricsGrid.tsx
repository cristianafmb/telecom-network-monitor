// src/components/MetricsGrid.tsx
'use client';

import { useNetworkDevices } from '../hooks/useNetworkDevices';
import MetricCard from './MetricCard';

export default function MetricsGrid() {
  const { data: devices, isLoading, isError } = useNetworkDevices();

  // Estados de carregamento e erro elegantes
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-xl border border-gray-200" />
        ))}
      </div>
    );
  }

  if (isError || !devices) {
    return (
      <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 font-medium text-sm">
        Failed to aggregate telemetry system metrics.
      </div>
    );
  }

  // LÓGICA DE ENGENHARIA: Calcular agregados em tempo real dos dispositivos
  const totalDevices = devices.length;
  const activeDevices = devices.filter(d => d.status === 'active').length;
  const offlineDevices = devices.filter(d => d.status === 'offline').length;
  
  // Média de latência dos dispositivos que não estão offline
  const activeWithLatency = devices.filter(d => d.status !== 'offline');
  const avgLatency = activeWithLatency.length > 0
    ? Math.round(activeWithLatency.reduce((acc, d) => acc + d.metrics.latencyMs, 0) / activeWithLatency.length)
    : 0;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard 
        title="Total Nodes" 
        value={totalDevices} 
        description="Monitored cloud endpoints"
        variant="default"
      />
      <MetricCard 
        title="Active Devices" 
        value={activeDevices} 
        description="Operational and broadcasting"
        variant="success"
      />
      <MetricCard 
        title="Avg Network Latency" 
        value={`${avgLatency} ms`} 
        description="Gateway-to-cloud telemetry"
        variant={avgLatency > 50 ? "warning" : "success"}
      />
      <MetricCard 
        title="Critical Alerts" 
        value={offlineDevices} 
        description="Requires immediate intervention"
        variant={offlineDevices > 0 ? "danger" : "default"}
      />
    </div>
  );
}