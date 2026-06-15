import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import MetricsGrid from '../MetricsGrid';
import { useNetworkDevices } from '../../hooks/useNetworkDevices';

// Fazemos mock do nosso hook para controlar exatamente o que a "API" devolve no teste
vi.mock('@/hooks/useNetworkDevices');

describe('MetricsGrid Component', () => {
  it('should correctly calculate and render aggregated network metrics', () => {
    // Simulamos um cenário real com 3 dispositivos em estados diferentes
    (useNetworkDevices as any).mockReturnValue({
      data: [
        { id: '1', status: 'active', metrics: { latencyMs: 10, packetLoss: 0 } },
        { id: '2', status: 'active', metrics: { latencyMs: 20, packetLoss: 0 } },
        { id: '3', status: 'offline', metrics: { latencyMs: 0, packetLoss: 100 } },
      ],
      isLoading: false,
      isError: false,
    });

    render(<MetricsGrid />);

    // Verificações (Assertions)
    expect(screen.getByText('3')).toBeInTheDocument(); // Total Nodes
    expect(screen.getByText('2')).toBeInTheDocument(); // Active Devices
    expect(screen.getByText('15 ms')).toBeInTheDocument(); // Média de latência: (10 + 20) / 2
    expect(screen.getByText('1')).toBeInTheDocument(); // Critical Alerts (1 offline)
  });

  it('should render loading skeleton when data is fetching', () => {
    (useNetworkDevices as any).mockReturnValue({ isLoading: true });
    
    const { container } = render(<MetricsGrid />);
    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
  });
});