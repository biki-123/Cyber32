import React from 'react';
import { SystemStats } from '../types';
import { ShieldCheck, Activity, Zap, AlertTriangle, Cpu, BarChart3, TrendingUp } from 'lucide-react';

interface RealtimeMetricsProps {
  stats: SystemStats;
  onSimulateAttack: (type: string) => void;
}

export const RealtimeMetrics: React.FC<RealtimeMetricsProps> = ({ stats, onSimulateAttack }) => {
  // Calculate total threat percentage for bar fill
  const totalCategoryPercent = (stats?.threatDistribution || []).reduce((acc, curr) => acc + curr.percentage, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {/* Metric 1: Attacks Blocked / sec */}
      <div className="p-5 bg-[#080a0f]/80 backdrop-blur-md rounded-lg border border-white/10 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-blue-500/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-widest text-gray-400 uppercase">Blocked / Sec</span>
          <div className="p-2 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-serif font-bold text-white flex items-baseline gap-2">
            {stats.attacksPerSec.toLocaleString()}
            <span className="text-xs font-sans text-emerald-400 flex items-center gap-0.5 font-normal">
              <TrendingUp className="w-3 h-3" /> +12.4%
            </span>
          </div>
          <p className="text-[11px] font-mono text-gray-400 mt-1">
            Total Today: <span className="text-blue-300 font-semibold">{stats.totalBlockedToday.toLocaleString()}</span>
          </p>
        </div>
        {/* Subtle bottom glowing line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
      </div>

      {/* Metric 2: Bandwidth Mitigation (Sparkline) */}
      <div className="p-5 bg-[#080a0f]/80 backdrop-blur-md rounded-lg border border-white/10 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-widest text-gray-400 uppercase">Mitigation Load</span>
          <div className="p-2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Activity className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-3xl font-serif font-bold text-white">
            {stats.bandwidthMitigatedGbps.toFixed(1)}{' '}
            <span className="text-sm font-sans text-gray-400 font-normal">Gbps</span>
          </div>
          {/* Mini Sparkline SVG */}
          <div className="h-8 w-full mt-2 flex items-end gap-1">
            {stats.bandwidthHistory.map((val, idx) => {
              const maxVal = Math.max(...stats.bandwidthHistory, 800);
              const heightPercent = Math.min(100, (val / maxVal) * 100);
              return (
                <div
                  key={idx}
                  className="flex-1 bg-emerald-500/40 hover:bg-emerald-400 rounded-t transition-all"
                  style={{ height: `${heightPercent}%` }}
                  title={`${val} Gbps`}
                />
              );
            })}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50" />
      </div>

      {/* Metric 3: DEFCON Threat Level Gauge */}
      <div className="p-5 bg-[#080a0f]/80 backdrop-blur-md rounded-lg border border-white/10 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-red-500/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-widest text-gray-400 uppercase">DEFCON Defense</span>
          <div className="p-2 rounded bg-red-500/10 text-red-400 border border-red-500/20">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-3xl font-serif font-bold text-red-400 flex items-center gap-2">
              LEVEL {stats.defconLevel}
            </div>
            <p className="text-[11px] font-mono text-amber-400 mt-1 uppercase tracking-widest">
              {stats.defconLevel <= 2 ? 'ACTIVE ELEVATED SHIELD' : 'NORMAL MONITORING'}
            </p>
          </div>
          {/* Defcon Indicator Pill */}
          <div className="flex flex-col gap-1">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <div
                key={lvl}
                className={`w-6 h-2 rounded-full transition-all ${
                  lvl >= stats.defconLevel
                    ? lvl === 1
                      ? 'bg-red-500 shadow-[0_0_8px_#ef4444]'
                      : lvl === 2
                      ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]'
                      : 'bg-emerald-500'
                    : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50" />
      </div>

      {/* Metric 4: Attack Category Distribution Spectrum */}
      <div className="p-5 bg-[#080a0f]/80 backdrop-blur-md rounded-lg border border-white/10 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-violet-500/40 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-widest text-gray-400 uppercase">Vector Breakdown</span>
          <div className="p-2 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20">
            <BarChart3 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 space-y-1.5">
          {/* Segmented Bar */}
          <div className="h-3 w-full bg-black/60 rounded-full overflow-hidden flex border border-white/5">
            {stats.threatDistribution.map((item, idx) => {
              const bgColors = [
                'bg-blue-500',
                'bg-red-500',
                'bg-amber-500',
                'bg-violet-500',
                'bg-emerald-500'
              ];
              return (
                <div
                  key={item.category}
                  className={`${bgColors[idx % bgColors.length]} h-full transition-all`}
                  style={{ width: `${item.percentage}%` }}
                  title={`${item.category}: ${item.percentage}%`}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-1 text-[10px] font-mono text-gray-300 pt-1">
            {stats.threatDistribution.slice(0, 4).map((item, idx) => (
              <div key={item.category} className="flex items-center justify-between truncate pr-1">
                <span className="text-gray-400 truncate">{item.category.split('/')[0]}</span>
                <span className="font-bold text-gray-200">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50" />
      </div>
    </div>
  );
};
