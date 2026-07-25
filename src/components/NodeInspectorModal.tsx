import React, { useState } from 'react';
import { CyberNode } from '../types';
import { X, Server, Shield, Activity, Lock, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';

interface NodeInspectorModalProps {
  node: CyberNode | null;
  onClose: () => void;
  onUpdateNodeStatus: (nodeId: string, status: CyberNode['status']) => void;
}

export const NodeInspectorModal: React.FC<NodeInspectorModalProps> = ({ node, onClose, onUpdateNodeStatus }) => {
  if (!node) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in font-mono">
      <div className="relative w-full max-w-xl bg-[#080a0f] border border-white/10 rounded-lg shadow-2xl overflow-hidden text-gray-100">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-serif">{node.name}</h3>
              <p className="text-xs text-gray-400">
                {node.location.city}, {node.location.country} ({node.ipAddress})
              </p>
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
          {/* Status Badge & Controls */}
          <div className="flex items-center justify-between p-3.5 bg-black/40 rounded border border-white/10">
            <div>
              <span className="text-gray-400 block text-[11px] tracking-widest uppercase">FIREWALL STATE</span>
              <span className="text-sm font-bold text-emerald-400 uppercase flex items-center gap-1.5 mt-0.5">
                <Shield className="w-4 h-4" />
                {node.firewallStatus} ACTIVE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onUpdateNodeStatus(node.id, 'operational')}
                className={`px-3 py-1.5 rounded border text-xs cursor-pointer transition-all ${
                  node.status === 'operational'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                    : 'bg-black/40 text-gray-400 border-white/10 hover:text-gray-200'
                }`}
              >
                Clear Threat
              </button>
              <button
                onClick={() => onUpdateNodeStatus(node.id, 'under-attack')}
                className={`px-3 py-1.5 rounded border text-xs cursor-pointer transition-all ${
                  node.status === 'under-attack'
                    ? 'bg-red-500/20 text-red-300 border-red-500/40 font-bold'
                    : 'bg-black/40 text-gray-400 border-white/10 hover:text-gray-200'
                }`}
              >
                Simulate Attack
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-black/40 rounded border border-white/10 space-y-1">
              <span className="text-gray-500 text-[11px] tracking-widest uppercase">Bandwidth Load</span>
              <div className="text-xl font-serif font-bold text-blue-300">{node.trafficGbps} Gbps</div>
              <div className="w-full bg-black/80 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div
                  className="bg-blue-500 h-full"
                  style={{ width: `${Math.min(100, (node.trafficGbps / 2000) * 100)}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 bg-black/40 rounded border border-white/10 space-y-1">
              <span className="text-gray-500 text-[11px] tracking-widest uppercase">Total Blocked Packets</span>
              <div className="text-xl font-serif font-bold text-amber-400">{node.blockedCount.toLocaleString()}</div>
              <p className="text-[10px] text-gray-500">Auto-mitigation active</p>
            </div>
          </div>

          {/* Active Listening Ports */}
          <div className="space-y-2">
            <span className="text-gray-400 text-[11px] uppercase tracking-widest font-semibold">
              Exposed Network Ports
            </span>
            <div className="flex flex-wrap gap-2">
              {node.ports.map((port) => (
                <div
                  key={port}
                  className="px-3 py-1.5 bg-black/40 border border-white/10 rounded text-gray-300 flex items-center gap-1.5"
                >
                  <Lock className="w-3 h-3 text-blue-400" />
                  <span>Port {port}</span>
                  <span className="text-[10px] text-emerald-400">LISTENING</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location Coordinates */}
          <div className="p-3 bg-black/40 rounded border border-white/10 flex items-center justify-between text-gray-400">
            <span>Coordinates:</span>
            <span className="text-gray-200">
              {node.location.lat.toFixed(4)}° N, {node.location.lng.toFixed(4)}° E
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-black/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-white/10 text-gray-200 hover:bg-white/20 transition-all cursor-pointer text-xs font-mono uppercase tracking-wider"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
