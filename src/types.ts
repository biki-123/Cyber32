export type BackgroundMode = 'global-mesh' | 'matrix-rain' | 'hex-grid' | 'cyber-highway';

export type ThreatSeverity = 'critical' | 'high' | 'medium' | 'low';

export type AttackCategory = 
  | 'DDoS / SYN Flood'
  | 'Ransomware Payload'
  | 'Zero-Day Exploit'
  | 'SQL Injection'
  | 'Credential Stuffing'
  | 'Man-In-The-Middle'
  | 'BGP Route Hijack'
  | 'API Key Exfiltration';

export interface GeoLocation {
  lat: number;
  lng: number;
  city: string;
  country: string;
  countryCode: string;
}

export interface CyberNode {
  id: string;
  name: string;
  location: GeoLocation;
  status: 'operational' | 'under-attack' | 'degraded' | 'isolated';
  trafficGbps: number;
  blockedCount: number;
  firewallStatus: 'active' | 'filtering' | 'alert';
  ipAddress: string;
  ports: number[];
}

export interface ThreatEvent {
  id: string;
  timestamp: string;
  sourceIp: string;
  targetIp: string;
  sourceLocation: GeoLocation;
  targetLocation: GeoLocation;
  severity: ThreatSeverity;
  category: AttackCategory;
  port: number;
  protocol: 'TCP' | 'UDP' | 'HTTP/2' | 'DNS' | 'ICMP';
  payloadSize: string;
  actionTaken: 'BLOCKED' | 'MITIGATED' | 'QUARANTINED' | 'FLAGGED';
  latencyMs: number;
}

export interface SystemStats {
  attacksPerSec: number;
  totalBlockedToday: number;
  bandwidthMitigatedGbps: number;
  defconLevel: 1 | 2 | 3 | 4 | 5;
  activeNodesCount: number;
  threatDistribution: {
    category: AttackCategory;
    percentage: number;
  }[];
  bandwidthHistory: number[]; // Sparkline data points
}

export interface GeminiThreatAnalysis {
  threatTitle: string;
  actorGroup: string;
  threatLevel: string;
  summary: string;
  vulnerabilityDetails: string;
  mitigationSteps: string[];
  cliCommands: string[];
  riskScore: number;
}
