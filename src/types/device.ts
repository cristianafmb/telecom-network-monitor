// src/types/device.ts

export type DeviceStatus = 'active' | 'warning' | 'offline';
export type DeviceType = 'Gateway' | 'Telemetry Module' | 'Router';

export interface DeviceMetrics {
  latencyMs: number;
  packetLoss: number;
  throughputGbps: number;
}

export interface DeviceSecurity {
  protocol: string;
  certificateStatus: 'valid' | 'expired' | 'revoked';
}

export interface NetworkDevice {
  id: string;
  name: string;
  type: DeviceType;
  region: string;
  status: DeviceStatus;
  metrics: DeviceMetrics;
  security: DeviceSecurity;
  lastConnected: string;
}