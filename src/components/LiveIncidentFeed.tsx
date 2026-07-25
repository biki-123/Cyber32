import React, { useState } from 'react';
import { ThreatEvent, ThreatSeverity } from '../types';
import { Terminal, ShieldAlert, Pause, Play, Search, Filter, Sparkles, AlertCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface LiveIncidentFeedProps {
  threats: ThreatEvent[];
  isFeedPaused: boolean;
  onToggleFeedPause: () => void;
  onSelectThreat: (threat: ThreatEvent) => void;
  onAnalyzeWithAI: (threat: ThreatEvent) => void;
  selectedSeverity: ThreatSeverity | 'all';
  onFilterSeverity: (sev: ThreatSeverity | 'all') => void;
}

export const LiveIncidentFeed: React.FC<LiveIncidentFeedProps> = ({
  threats,
  isFeedPaused,
  onToggleFeedPause,
  onSelectThreat,
  onAnalyzeWithAI,
  selectedSeverity,
  onFilterSeverity
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredThreats = threats.filter((threat) => {
    const matchesSev = selectedSeverity === 'all' || threat.severity === selectedSeverity;
    const matchesSearch =
      searchQuery === '' ||
      threat.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.sourceIp.includes(searchQuery) ||
      threat.sourceLocation.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.targetLocation.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSev && matchesSearch;
  });

  const getSeverityBadge = (severity: ThreatSeverity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 text-red-400 border-red-500/40';
      case 'high':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'medium':
        return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40';
      case 'low':
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
    }
  };

  return (
    <div className="w-full bg-[#080a0f]/90 backdrop-blur-md rounded-lg border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[520px]">
      {/* Feed Header */}
      <div className="flex flex-wrap items-center justify-between px-5 py-3.5 border-b border-white/10 bg-black/40 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded bg-red-500/10 border border-red-500/30 text-red-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white flex items-center gap-2 font-mono">
              INCIDENT & PACKET TELEMETRY
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </h3>
            <p className="text-xs text-gray-400 font-mono">Real-time threat ingress & packet inspection feed</p>
          </div>
        </div>

        {/* Controls: Search, Filter, Pause */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search IP, vector, city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-black/60 border border-white/10 rounded text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500/60 font-mono w-44"
            />
          </div>

          {/* Severity filter dropdown */}
          <div className="flex items-center bg-black/40 border border-white/10 rounded p-0.5 text-xs font-mono">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => onFilterSeverity(sev)}
                className={`px-2.5 py-1 rounded capitalize transition-all cursor-pointer ${
                  selectedSeverity === sev
                    ? 'bg-blue-600/30 text-white font-semibold border border-blue-500/40'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          {/* Feed Pause Toggle Button */}
          <button
            onClick={onToggleFeedPause}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono border transition-all cursor-pointer uppercase ${
              isFeedPaused
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-black/40 border-white/10 text-gray-300 hover:bg-white/5'
            }`}
          >
            {isFeedPaused ? <Play className="w-3.5 h-3.5 fill-amber-300" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isFeedPaused ? 'RESUME STREAM' : 'PAUSE'}</span>
          </button>
        </div>
      </div>

      {/* Stream Table */}
      <div className="flex-1 overflow-y-auto font-mono text-xs divide-y divide-white/5 custom-scrollbar">
        {filteredThreats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-2">
            <AlertCircle className="w-8 h-8 stroke-1 text-gray-600" />
            <p>No telemetry events match current filter parameters</p>
          </div>
        ) : (
          filteredThreats.map((threat) => (
            <div
              key={threat.id}
              className="p-3.5 hover:bg-white/[0.03] transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-3 group"
            >
              {/* Left Column: Timestamp, Severity, Vector */}
              <div className="flex items-center gap-3 min-w-[280px]">
                <span className="text-gray-500 text-[11px] font-mono">{threat.timestamp}</span>
                <span
                  className={`px-2 py-0.5 rounded border text-[10px] uppercase font-semibold ${getSeverityBadge(
                    threat.severity
                  )}`}
                >
                  {threat.severity}
                </span>
                <span className="text-gray-100 font-medium">{threat.category}</span>
              </div>

              {/* Middle Column: Origin & Target */}
              <div className="flex items-center gap-2 text-gray-300 text-xs">
                <span className="text-amber-300 font-semibold">{threat.sourceIp}</span>
                <span className="text-gray-500">({threat.sourceLocation.countryCode})</span>
                <span className="text-gray-500">&rarr;</span>
                <span className="text-blue-300">{threat.targetLocation.city}</span>
                <span className="text-gray-500 text-[11px]">Port {threat.port}</span>
              </div>

              {/* Right Column: Action Badge & AI Threat Analyzer button */}
              <div className="flex items-center gap-2 self-end md:self-center">
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {threat.actionTaken}
                </span>

                <button
                  onClick={() => onSelectThreat(threat)}
                  className="px-2.5 py-1 rounded bg-black/40 hover:bg-white/10 text-gray-300 border border-white/10 hover:text-white transition-all text-[11px] cursor-pointer flex items-center gap-1"
                >
                  Inspect
                </button>

                <button
                  onClick={() => onAnalyzeWithAI(threat)}
                  className="px-2.5 py-1 rounded bg-gradient-to-r from-violet-600/30 to-blue-600/30 hover:from-violet-600/50 hover:to-blue-600/50 text-blue-200 border border-violet-500/40 transition-all text-[11px] cursor-pointer flex items-center gap-1.5 shadow-lg group-hover:scale-105"
                >
                  <Sparkles className="w-3 h-3 text-blue-300 animate-spin" style={{ animationDuration: '4s' }} />
                  AI Analyze
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Feed Footer Bar */}
      <div className="px-5 py-2.5 bg-black/40 border-t border-white/10 text-[11px] font-mono text-gray-400 flex items-center justify-between">
        <span>Active Log Buffer: {filteredThreats.length} events recorded</span>
        <span className="flex items-center gap-2">
          Status: {isFeedPaused ? <span className="text-amber-400">Stream Paused</span> : <span className="text-emerald-400">Live Ingress Active</span>}
        </span>
      </div>
    </div>
  );
};
