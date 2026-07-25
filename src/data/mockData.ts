import { CyberNode, ThreatEvent, SystemStats } from '../types';

export const INITIAL_NODES: CyberNode[] = [
  {
    id: 'node-us-east',
    name: 'US-East Cyber Hub (Ashburn)',
    location: { lat: 39.0438, lng: -77.4874, city: 'Ashburn', country: 'United States', countryCode: 'US' },
    status: 'operational',
    trafficGbps: 840,
    blockedCount: 142090,
    firewallStatus: 'active',
    ipAddress: '198.51.100.42',
    ports: [80, 443, 22, 8443, 53]
  },
  {
    id: 'node-us-west',
    name: 'US-West Operations Node (San Francisco)',
    location: { lat: 37.7749, lng: -122.4194, city: 'San Francisco', country: 'United States', countryCode: 'US' },
    status: 'under-attack',
    trafficGbps: 1250,
    blockedCount: 389400,
    firewallStatus: 'filtering',
    ipAddress: '203.0.113.88',
    ports: [80, 443, 22, 3389, 1433]
  },
  {
    id: 'node-eu-central',
    name: 'EU-Central Shield (Frankfurt)',
    location: { lat: 50.1109, lng: 8.6821, city: 'Frankfurt', country: 'Germany', countryCode: 'DE' },
    status: 'operational',
    trafficGbps: 960,
    blockedCount: 215430,
    firewallStatus: 'active',
    ipAddress: '185.199.108.153',
    ports: [80, 443, 22, 25, 9092]
  },
  {
    id: 'node-eu-west',
    name: 'UK SOC Gateway (London)',
    location: { lat: 51.5074, lng: -0.1278, city: 'London', country: 'United Kingdom', countryCode: 'GB' },
    status: 'operational',
    trafficGbps: 720,
    blockedCount: 184200,
    firewallStatus: 'active',
    ipAddress: '151.101.1.140',
    ports: [80, 443, 53, 1194]
  },
  {
    id: 'node-ap-northeast',
    name: 'APAC Prime Firewall (Tokyo)',
    location: { lat: 35.6762, lng: 139.6503, city: 'Tokyo', country: 'Japan', countryCode: 'JP' },
    status: 'degraded',
    trafficGbps: 1680,
    blockedCount: 512040,
    firewallStatus: 'alert',
    ipAddress: '114.114.114.114',
    ports: [80, 443, 8080, 27017]
  },
  {
    id: 'node-ap-southeast',
    name: 'SG Quantum Defense (Singapore)',
    location: { lat: 1.3521, lng: 103.8198, city: 'Singapore', country: 'Singapore', countryCode: 'SG' },
    status: 'operational',
    trafficGbps: 610,
    blockedCount: 98400,
    firewallStatus: 'active',
    ipAddress: '103.28.248.1',
    ports: [80, 443, 22, 6379]
  },
  {
    id: 'node-sa-east',
    name: 'LATAM Cyber Grid (São Paulo)',
    location: { lat: -23.5505, lng: -46.6333, city: 'São Paulo', country: 'Brazil', countryCode: 'BR' },
    status: 'operational',
    trafficGbps: 490,
    blockedCount: 76300,
    firewallStatus: 'active',
    ipAddress: '177.136.252.1',
    ports: [80, 443, 22]
  },
  {
    id: 'node-ap-south',
    name: 'IN Gateway Cluster (Mumbai)',
    location: { lat: 19.076, lng: 72.8777, city: 'Mumbai', country: 'India', countryCode: 'IN' },
    status: 'under-attack',
    trafficGbps: 1100,
    blockedCount: 298100,
    firewallStatus: 'filtering',
    ipAddress: '103.21.244.0',
    ports: [80, 443, 3306, 5432]
  }
];

export const INITIAL_STATS: SystemStats = {
  attacksPerSec: 1428,
  totalBlockedToday: 18492040,
  bandwidthMitigatedGbps: 482.5,
  defconLevel: 2,
  activeNodesCount: 8,
  threatDistribution: [
    { category: 'DDoS / SYN Flood', percentage: 42 },
    { category: 'Zero-Day Exploit', percentage: 21 },
    { category: 'Ransomware Payload', percentage: 15 },
    { category: 'Credential Stuffing', percentage: 12 },
    { category: 'SQL Injection', percentage: 10 }
  ],
  bandwidthHistory: [320, 340, 310, 420, 580, 490, 610, 530, 480, 540, 680, 720, 610, 520, 482]
};

export const MOCK_ATTACK_SOURCES = [
  { ip: '185.220.101.4', city: 'Bucharest', country: 'Romania', code: 'RO', lat: 44.4323, lng: 26.1063 },
  { ip: '45.141.215.12', city: 'Moscow', country: 'Russia', code: 'RU', lat: 55.7558, lng: 37.6173 },
  { ip: '112.124.52.89', city: 'Hangzhou', country: 'China', code: 'CN', lat: 30.2741, lng: 120.1551 },
  { ip: '103.14.26.10', city: 'Hanoi', country: 'Vietnam', code: 'VN', lat: 21.0285, lng: 105.8542 },
  { ip: '190.103.178.44', city: 'Buenos Aires', country: 'Argentina', code: 'AR', lat: -34.6037, lng: -58.3816 },
  { ip: '197.210.64.12', city: 'Lagos', country: 'Nigeria', code: 'NG', lat: 6.5244, lng: 3.3792 },
  { ip: '193.161.193.5', city: 'Kyiv', country: 'Ukraine', code: 'UA', lat: 50.4501, lng: 30.5234 },
  { ip: '180.250.32.91', city: 'Jakarta', country: 'Indonesia', code: 'ID', lat: -6.2088, lng: 106.8456 }
];

export function generateRandomThreat(): ThreatEvent {
  const source = MOCK_ATTACK_SOURCES[Math.floor(Math.random() * MOCK_ATTACK_SOURCES.length)];
  const targetNode = INITIAL_NODES[Math.floor(Math.random() * INITIAL_NODES.length)];

  const severities: ('critical' | 'high' | 'medium' | 'low')[] = ['critical', 'high', 'high', 'medium', 'medium', 'low'];
  const categories: ('DDoS / SYN Flood' | 'Ransomware Payload' | 'Zero-Day Exploit' | 'SQL Injection' | 'Credential Stuffing' | 'Man-In-The-Middle' | 'BGP Route Hijack' | 'API Key Exfiltration')[] = [
    'DDoS / SYN Flood',
    'Ransomware Payload',
    'Zero-Day Exploit',
    'SQL Injection',
    'Credential Stuffing',
    'Man-In-The-Middle',
    'BGP Route Hijack',
    'API Key Exfiltration'
  ];

  const ports = [80, 443, 22, 3389, 8080, 53, 1433, 27017, 9092];
  const protocols: ('TCP' | 'UDP' | 'HTTP/2' | 'DNS' | 'ICMP')[] = ['TCP', 'UDP', 'HTTP/2', 'DNS', 'ICMP'];
  const actions: ('BLOCKED' | 'MITIGATED' | 'QUARANTINED' | 'FLAGGED')[] = ['BLOCKED', 'BLOCKED', 'MITIGATED', 'QUARANTINED', 'FLAGGED'];

  const severity = severities[Math.floor(Math.random() * severities.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const port = ports[Math.floor(Math.random() * ports.length)];
  const protocol = protocols[Math.floor(Math.random() * protocols.length)];
  const actionTaken = actions[Math.floor(Math.random() * actions.length)];

  const now = new Date();
  const timestamp = now.toTimeString().split(' ')[0] + '.' + Math.floor(now.getMilliseconds() / 10).toString().padStart(2, '0');

  return {
    id: 'evt-' + Math.random().toString(36).substring(2, 9),
    timestamp,
    sourceIp: source.ip,
    targetIp: targetNode.ipAddress,
    sourceLocation: {
      lat: source.lat + (Math.random() - 0.5) * 2,
      lng: source.lng + (Math.random() - 0.5) * 2,
      city: source.city,
      country: source.country,
      countryCode: source.code
    },
    targetLocation: targetNode.location,
    severity,
    category,
    port,
    protocol,
    payloadSize: (Math.random() * 450 + 12).toFixed(1) + ' KB',
    actionTaken,
    latencyMs: Math.floor(Math.random() * 38 + 4)
  };
}
