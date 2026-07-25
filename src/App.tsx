import React, { useState, useEffect } from 'react';
import {
  BackgroundMode,
  CyberNode,
  ThreatEvent,
  SystemStats,
  ThreatSeverity
} from './types';
import { INITIAL_NODES, INITIAL_STATS, generateRandomThreat } from './data/mockData';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Navbar } from './components/Navbar';
import { RealtimeMetrics } from './components/RealtimeMetrics';
import { ThreatMapCanvas } from './components/ThreatMapCanvas';
import { LiveIncidentFeed } from './components/LiveIncidentFeed';
import { NodeInspectorModal } from './components/NodeInspectorModal';
import { ThreatDetailModal } from './components/ThreatDetailModal';
import { AIThreatAnalyzerModal } from './components/AIThreatAnalyzerModal';
import { AccountRecoverySuiteModal } from './components/AccountRecoverySuiteModal';
import { cyberAudio } from './utils/audio';

export default function App() {
  // Background Video / Animation Controls State
  const [bgMode, setBgMode] = useState<BackgroundMode>('global-mesh');
  const [bgSpeed, setBgSpeed] = useState<number>(1);
  const [isBgPaused, setIsBgPaused] = useState<boolean>(false);
  const [showScanlines, setShowScanlines] = useState<boolean>(true);
  const [colorTheme, setColorTheme] = useState<'cyan' | 'emerald' | 'crimson' | 'violet'>('cyan');
  const [intensityModifier, setIntensityModifier] = useState<number>(1);

  // SOC State & Telemetry Data
  const [nodes, setNodes] = useState<CyberNode[]>(INITIAL_NODES);
  const [stats, setStats] = useState<SystemStats>(INITIAL_STATS);
  const [threats, setThreats] = useState<ThreatEvent[]>([]);
  const [isFeedPaused, setIsFeedPaused] = useState<boolean>(false);
  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState<ThreatSeverity | 'all'>('all');

  // Modals
  const [selectedNode, setSelectedNode] = useState<CyberNode | null>(null);
  const [selectedThreat, setSelectedThreat] = useState<ThreatEvent | null>(null);
  const [aiThreatTarget, setAiThreatTarget] = useState<ThreatEvent | null>(null);
  const [isRecoverySuiteOpen, setIsRecoverySuiteOpen] = useState<boolean>(false);

  // Seed initial threats
  useEffect(() => {
    const initialList: ThreatEvent[] = [];
    for (let i = 0; i < 15; i++) {
      initialList.push(generateRandomThreat());
    }
    setThreats(initialList);
  }, []);

  // Real-time telemetry tick loop (generates attacks, increments stats)
  useEffect(() => {
    if (isFeedPaused) return;

    const interval = setInterval(() => {
      const newThreat = generateRandomThreat();

      // Audio ping for critical threats
      if (newThreat.severity === 'critical') {
        cyberAudio.playAlert();
      }

      setThreats((prev) => [newThreat, ...prev.slice(0, 49)]);

      // Update System Stats
      setStats((prev) => {
        const newAttacksPerSec = Math.max(1100, Math.min(2800, prev.attacksPerSec + Math.floor((Math.random() - 0.48) * 45)));
        const newTotal = prev.totalBlockedToday + Math.floor(Math.random() * 8 + 1);

        // Update bandwidth sparkline history
        const newBandwidth = Math.max(300, Math.min(950, prev.bandwidthMitigatedGbps + (Math.random() - 0.49) * 20));
        const newHistory = [...prev.bandwidthHistory.slice(1), Math.round(newBandwidth)];

        return {
          ...prev,
          attacksPerSec: newAttacksPerSec,
          totalBlockedToday: newTotal,
          bandwidthMitigatedGbps: newBandwidth,
          bandwidthHistory: newHistory
        };
      });

      // Increment target node blocked count
      setNodes((prevNodes) =>
        prevNodes.map((n) => {
          if (n.ipAddress === newThreat.targetIp) {
            return { ...n, blockedCount: n.blockedCount + 1 };
          }
          return n;
        })
      );
    }, 1800);

    return () => clearInterval(interval);
  }, [isFeedPaused]);

  // Trigger Simulated Attack Spike
  const handleTriggerAttackSimulation = (attackType: string) => {
    // Flash background intensity & play alarm
    cyberAudio.playAlert();
    setIntensityModifier(2.5);
    setTimeout(() => setIntensityModifier(1), 3500);

    // Inject batch of critical threats
    const criticalThreats: ThreatEvent[] = Array.from({ length: 6 }, () => {
      const t = generateRandomThreat();
      t.severity = 'critical';
      t.category = attackType as any;
      return t;
    });

    setThreats((prev) => [...criticalThreats, ...prev.slice(0, 40)]);

    // Update stats to Defcon 1
    setStats((prev) => ({
      ...prev,
      defconLevel: 1,
      attacksPerSec: prev.attacksPerSec + 1400,
      bandwidthMitigatedGbps: Math.min(980, prev.bandwidthMitigatedGbps + 320)
    }));

    // Reset Defcon level after 8s
    setTimeout(() => {
      setStats((prev) => ({ ...prev, defconLevel: 2 }));
    }, 8000);
  };

  const handleUpdateNodeStatus = (nodeId: string, status: CyberNode['status']) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === nodeId ? { ...n, status } : n))
    );
  };

  return (
    <div className="relative min-h-screen bg-[#050608] text-gray-100 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* Background Fullscreen Animated Video Canvas */}
      <BackgroundCanvas
        mode={bgMode}
        speed={bgSpeed}
        isPaused={isBgPaused}
        showScanlines={showScanlines}
        colorTheme={colorTheme}
        intensityModifier={intensityModifier}
      />

      {/* Main Content Layout Overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Command Navbar */}
        <Navbar
          bgMode={bgMode}
          onChangeBgMode={setBgMode}
          bgSpeed={bgSpeed}
          onChangeBgSpeed={setBgSpeed}
          isBgPaused={isBgPaused}
          onToggleBgPause={() => setIsBgPaused(!isBgPaused)}
          showScanlines={showScanlines}
          onToggleScanlines={() => setShowScanlines(!showScanlines)}
          colorTheme={colorTheme}
          onChangeColorTheme={setColorTheme}
          onTriggerAttackSimulation={handleTriggerAttackSimulation}
          onOpenRecoverySuite={() => setIsRecoverySuiteOpen(true)}
        />

        {/* Dashboard Content Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 space-y-6">
          {/* Top Row: Realtime Metric Cards & DEFCON Meter */}
          <RealtimeMetrics stats={stats} onSimulateAttack={handleTriggerAttackSimulation} />

          {/* Middle Row: Interactive Global Threat Radar Map */}
          <ThreatMapCanvas
            nodes={nodes}
            recentThreats={threats.slice(0, 8)}
            selectedSeverity={selectedSeverityFilter}
            onSelectNode={(node) => setSelectedNode(node)}
            onSelectThreat={(threat) => setSelectedThreat(threat)}
          />

          {/* Bottom Row: Live Incident & SOC Packet Stream */}
          <LiveIncidentFeed
            threats={threats}
            isFeedPaused={isFeedPaused}
            onToggleFeedPause={() => setIsFeedPaused(!isFeedPaused)}
            onSelectThreat={(threat) => setSelectedThreat(threat)}
            onAnalyzeWithAI={(threat) => setAiThreatTarget(threat)}
            selectedSeverity={selectedSeverityFilter}
            onFilterSeverity={setSelectedSeverityFilter}
          />
        </main>

        {/* Footer Bar */}
        <footer className="w-full bg-black/80 backdrop-blur-md border-t border-white/10 py-4 px-6 text-xs font-mono text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span>AegisSentinel Defensive Shield Active</span>
          </div>
          <div>All threat vectors auto-mitigated & encrypted via quantum-grade firewalls</div>
        </footer>
      </div>

      {/* Modals */}
      <NodeInspectorModal
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
        onUpdateNodeStatus={handleUpdateNodeStatus}
      />

      <ThreatDetailModal
        threat={selectedThreat}
        onClose={() => setSelectedThreat(null)}
        onAnalyzeWithAI={(threat) => setAiThreatTarget(threat)}
      />

      <AIThreatAnalyzerModal
        threat={aiThreatTarget}
        onClose={() => setAiThreatTarget(null)}
      />

      <AccountRecoverySuiteModal
        isOpen={isRecoverySuiteOpen}
        onClose={() => setIsRecoverySuiteOpen(false)}
      />
    </div>
  );
}
