// src/components/DeviceTable.tsx
'use client';

import { useNetworkDevices } from '../hooks/useNetworkDevices';
import { useSearchParams } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import Card from './ui/Card';

export default function DeviceTable() {
  const queryClient = useQueryClient();
  const { data: devices, isLoading, isError } = useNetworkDevices();
  const searchParams = useSearchParams();
  const [pingingId, setPingingId] = useState<string | null>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Simulação de uma Mutação (Ação de escrita / POST no Servidor)
  const pingMutation = useMutation({
    mutationFn: async (deviceId: string) => {
      setPingingId(deviceId);
      // Simula uma latência de rede de 1.5 segundos para o pedido chegar ao servidor
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return deviceId;
    },
    onSuccess: () => {
      // Invalida o cache do React Query para forçar um re-fetch automático dos dados frescos
      queryClient.invalidateQueries({ queryKey: ['network-devices'] });
      alert('Ping command executed successfully. Telemetry tunnel rebuilt.');
      setPingingId(null);
    },
  });

    if (!mounted || isLoading) {
    return (
      <div className="flex-1 w-full bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500">
        A carregar infraestrutura de tabelas de rede...
      </div>
    );
  }

  if (isLoading) return <div className="flex-1 w-full bg-white rounded-xl border border-gray-200 p-8 text-center text-sm text-gray-500 animate-pulse">Filtering network nodes...</div>;
  if (isError || !devices) return <div className="flex-1 w-full bg-red-50 rounded-xl border border-red-200 p-8 text-center text-sm text-red-700 font-medium">Error rendering telemetry data stream.</div>;

  const regionFilter = searchParams.get('region');
  const statusFilter = searchParams.get('status');
  const typeFilter = searchParams.get('type');

  const filteredDevices = devices.filter((device) => {
    const matchesRegion = !regionFilter || regionFilter === 'all' || device.region === regionFilter;
    const matchesStatus = !statusFilter || statusFilter === 'all' || device.status === statusFilter;
    const matchesType = !typeFilter || typeFilter === 'all' || device.type === typeFilter;
    return matchesRegion && matchesStatus && matchesType;
  });

  return (
    <Card className="flex-1 w-full overflow-hidden !p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <th className="py-4 px-6">Device Details</th>
              <th className="py-4 px-6">Region</th>
              <th className="py-4 px-6">Status</th>
              <th className="py-4 px-6">Telemetry</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredDevices.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 px-6 text-center text-gray-400 font-medium bg-gray-50/30">
                  No active infrastructure matches the selected filters.
                </td>
              </tr>
            ) : (
              filteredDevices.map((device) => (
                <tr key={device.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-semibold text-gray-900">{device.name}</div>
                    <div className="text-xs text-gray-400 font-mono mt-0.5">{device.id}</div>
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-medium">{device.region}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                      ${device.status === 'active' ? 'bg-green-50 text-green-700' : ''}
                      ${device.status === 'warning' ? 'bg-amber-50 text-amber-700' : ''}
                      ${device.status === 'offline' ? 'bg-red-50 text-red-700' : ''}
                    `}>
                      <span className={`w-1.5 h-1.5 rounded-full 
                        ${device.status === 'active' ? 'bg-green-500' : ''}
                        ${device.status === 'warning' ? 'bg-amber-500' : ''}
                        ${device.status === 'offline' ? 'bg-red-500' : ''}
                      `} />
                      {device.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-gray-700 font-medium">{device.metrics.latencyMs}ms latency</div>
                    <div className="text-xs text-gray-400 font-semibold mt-0.5">{device.metrics.packetLoss}% loss</div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => pingMutation.mutate(device.id)}
                      disabled={pingingId !== null}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all
                        ${pingingId === device.id
                          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed animate-pulse'
                          : 'bg-white text-blue-600 border-blue-200 hover:bg-blue-50/50 hover:border-blue-300'
                        }`}
                    >
                      {pingingId === device.id ? 'Pinging...' : 'Ping Node'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}