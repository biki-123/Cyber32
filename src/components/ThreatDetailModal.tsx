import React from 'react';
import { ThreatEvent } from '../types';
import { X, ShieldAlert, Sparkles, Terminal, MapPin, Globe, Cpu, ArrowRight } from 'lucide-react';

interface ThreatDetailModalProps {
  threat: ThreatEvent | null;
  onClose: () => void;
  onAnalyzeWithAI: (threat: ThreatEvent) => void;
}

export const ThreatDetailModal: React.FC<ThreatDetailModalProps> = ({ threat, onClose, onAnalyzeWithAI }) => {
  if (!threat) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in font-mono">
      <div className="relative w-full max-w-2xl bg-[#080a0f] border border-white/10 rounded-lg shadow-2xl overflow-hidden text-gray-100">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded bg-red-500/10 border border-red-500/30 text-red-400">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-serif flex items-center gap-2">
                THREAT INCIDENT LOG
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-red-500/20 text-red-400 border border-red-500/40">
                  {threat.severity}
                </span>
              </h3>
              <p className="text-xs text-gray-400">ID: {threat.id} &bull; Timestamp: {threat.timestamp}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded bg-black/40 text-gray-400 hover:text-white border border-white/10 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-xs">
          {/* Main Threat Overview Box */}
          <div className="p-4 bg-black/40 rounded border border-white/10 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-gray-400 uppercase tracking-widest text-[10px]">Attack Vector:</span>
              <span className="text-blue-300 font-bold text-sm">{threat.category}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-gray-300">
              <div>
                <span className="text-gray-500 block uppercase tracking-widest text-[10px]">Origin IP (Attacker):</span>
                <span className="text-amber-400 font-bold">{threat.sourceIp}</span>
                <p className="text-[11px] text-gray-400">
                  {threat.sourceLocation.city}, {threat.sourceLocation.country} ({threat.sourceLocation.countryCode})
                </p>
              </div>

              <div>
                <span className="text-gray-500 block uppercase tracking-widest text-[10px]">Target Server Node:</span>
                <span className="text-emerald-400 font-bold">{threat.targetIp}</span>
                <p className="text-[11px] text-gray-400">{threat.targetLocation.city} SOC Gateway</p>
              </div>
            </div>
          </div>

          {/* Network Packet Properties */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-black/40 rounded border border-white/10">
              <span className="text-gray-500 block text-[10px] uppercase tracking-widest">Destination Port</span>
              <span className="text-blue-300 font-bold text-sm">Port {threat.port}</span>
            </div>
            <div className="p-3 bg-black/40 rounded border border-white/10">
              <span className="text-gray-500 block text-[10px] uppercase tracking-widest">Protocol</span>
              <span className="text-gray-200 font-bold text-sm">{threat.protocol}</span>
            </div>
            <div className="p-3 bg-black/40 rounded border border-white/10">
              <span className="text-gray-500 block text-[10px] uppercase tracking-widest">Payload Size</span>
              <span className="text-gray-200 font-bold text-sm">{threat.payloadSize}</span>
            </div>
          </div>

          {/* Hex Packet Dump Simulator */}
          <div className="space-y-1.5">
            <span className="text-gray-400 text-[10px] uppercase tracking-widest font-semibold">
              RAW PACKET HEURISTIC DUMP
            </span>
            <div className="p-3 bg-black/60 border border-white/10 rounded font-mono text-[11px] text-emerald-400 space-y-1 overflow-x-auto">
              <div>0x0000: 4500 003c 1c2d 4000 4006 b97a c0a8 0101</div>
              <div>0x0010: c0a8 0164 0016 03eb 0000 0000 0000 0000</div>
              <div>0x0020: 5002 2000 917c 0000 4745 5420 2f20 4854</div>
              <div className="text-red-400">0x0030: 5450 2f31 2e31 0d0a 486f 7374 3a20 7461</div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-black/60 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-white/10 text-gray-300 hover:bg-white/20 transition-all cursor-pointer text-xs uppercase tracking-wider"
          >
            Close Detail
          </button>

          <button
            onClick={() => {
              onClose();
              onAnalyzeWithAI(threat);
            }}
            className="px-4 py-2 rounded bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
          >
            <Sparkles className="w-4 h-4 text-blue-300" />
            Launch Gemini AI Threat Brief
          </button>
        </div>
      </div>
    </div>
  );
};
