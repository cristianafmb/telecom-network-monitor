// src/hooks/useNetworkDevices.ts
import { useQuery } from '@tanstack/react-query';
import { NetworkDevice } from '../types/device';

// Função assíncrona pura para simular o pedido HTTP REST
const fetchDevices = async (): Promise<NetworkDevice[]> => {
  const response = await fetch('/network-data.json');

  // const response = await fetch('https://api.telemetria.infraestrutura.com/v1/devices', {
  //   headers: { 'Authorization': `Bearer ${token}` }
  // });
    
  if (!response.ok) {
    throw new Error('Critical connection failure with the telemetry backend server.');
  }
  
  return response.json();
};

export function useNetworkDevices() {
  return useQuery<NetworkDevice[], Error>({
    queryKey: ['network-devices'],
    queryFn: fetchDevices,
    // Configurações de Engenharia Real:
    refetchInterval: 10000, // Polling: Atualiza os dados a cada 10 segundos em background
    staleTime: 5000,        // Considera os dados "frescos" durante 5 segundos
  });
}