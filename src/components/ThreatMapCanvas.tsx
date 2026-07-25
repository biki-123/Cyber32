import React, { useRef, useEffect, useState } from 'react';
import { CyberNode, ThreatEvent, ThreatSeverity } from '../types';
import { Shield, ShieldAlert, Radio, Flame, Server, AlertCircle } from 'lucide-react';

interface ThreatMapCanvasProps {
  nodes: CyberNode[];
  recentThreats: ThreatEvent[];
  selectedSeverity: ThreatSeverity | 'all';
  onSelectNode: (node: CyberNode) => void;
  onSelectThreat: (threat: ThreatEvent) => void;
}

export const ThreatMapCanvas: React.FC<ThreatMapCanvasProps> = ({
  nodes,
  recentThreats,
  selectedSeverity,
  onSelectNode,
  onSelectThreat
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredNode, setHoveredNode] = useState<CyberNode | null>(null);

  // Convert lat/lng to canvas x,y coordinates
  const latLngToCoords = (lat: number, lng: number, width: number, height: number) => {
    // Equirectangular projection with margin
    const x = ((lng + 180) / 360) * (width * 0.9) + width * 0.05;
    const y = ((90 - lat) / 180) * (height * 0.8) + height * 0.1;
    return { x, y };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Active attack arc animations
    const activeArcs = recentThreats
      .filter((t) => selectedSeverity === 'all' || t.severity === selectedSeverity)
      .map((threat) => {
        const start = latLngToCoords(threat.sourceLocation.lat, threat.sourceLocation.lng, width, height);
        const end = latLngToCoords(threat.targetLocation.lat, threat.targetLocation.lng, width, height);
        return {
          threat,
          start,
          end,
          progress: Math.random(),
          speed: 0.015 + Math.random() * 0.02
        };
      });

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Draw World Grid Lines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([4, 8]);

      // Latitudes
      for (let y = height * 0.1; y < height * 0.9; y += height * 0.15) {
        ctx.beginPath();
        ctx.moveTo(width * 0.05, y);
        ctx.lineTo(width * 0.95, y);
        ctx.stroke();
      }
      // Longitudes
      for (let x = width * 0.05; x < width * 0.95; x += width * 0.1) {
        ctx.beginPath();
        ctx.moveTo(x, height * 0.1);
        ctx.lineTo(x, height * 0.9);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Draw Attack Arcs & Flying Trajectories
      activeArcs.forEach((arc) => {
        arc.progress = (arc.progress + arc.speed) % 1;

        const { start, end, progress, threat } = arc;

        // Quadratic bezier arc control point
        const midX = (start.x + end.x) / 2;
        const midY = Math.min(start.y, end.y) - 60 - Math.abs(start.x - end.x) * 0.15;

        // Draw Arc Path
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.quadraticCurveTo(midX, midY, end.x, end.y);

        let arcColor = 'rgba(6, 182, 212, 0.25)';
        let headColor = '#06b6d4';
        if (threat.severity === 'critical') {
          arcColor = 'rgba(239, 68, 68, 0.35)';
          headColor = '#ef4444';
        } else if (threat.severity === 'high') {
          arcColor = 'rgba(245, 158, 11, 0.35)';
          headColor = '#f59e0b';
        }

        ctx.strokeStyle = arcColor;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Calculate current position along curve (B(t) = (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2)
        const t = progress;
        const currX = (1 - t) * (1 - t) * start.x + 2 * (1 - t) * t * midX + t * t * end.x;
        const currY = (1 - t) * (1 - t) * start.y + 2 * (1 - t) * t * midY + t * t * end.y;

        // Draw projectile head
        ctx.beginPath();
        ctx.arc(currX, currY, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = headColor;
        ctx.shadowBlur = 10;
        ctx.shadowColor = headColor;
        ctx.fill();

        // Draw target hit ripple if near target
        if (t > 0.92) {
          ctx.beginPath();
          ctx.arc(end.x, end.y, (1 - t) * 80, 0, Math.PI * 2);
          ctx.strokeStyle = headColor;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });

      // Draw Global Nodes
      nodes.forEach((node) => {
        const { x, y } = latLngToCoords(node.location.lat, node.location.lng, width, height);

        const isUnderAttack = node.status === 'under-attack';
        const isDegraded = node.status === 'degraded';

        const baseColor = isUnderAttack ? '#ef4444' : isDegraded ? '#f59e0b' : '#10b981';

        // Outer pulsing radar ring
        const pulse = (frame * 0.05 + x) % (Math.PI * 2);
        const ringRadius = 10 + Math.sin(pulse) * 4;

        ctx.beginPath();
        ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = isUnderAttack ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node center
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = baseColor;
        ctx.shadowBlur = 15;
        ctx.shadowColor = baseColor;
        ctx.fill();

        // Node name label
        ctx.font = '10px sans-serif';
        ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
        ctx.textAlign = 'center';
        ctx.fillText(node.location.city, x, y + 18);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [nodes, recentThreats, selectedSeverity]);

  // Handle canvas clicks to pick closest node or threat
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    let closestNode: CyberNode | null = null;
    let minDist = 25; // max radius threshold

    nodes.forEach((node) => {
      const coords = latLngToCoords(node.location.lat, node.location.lng, canvas.width, canvas.height);
      const dist = Math.sqrt(Math.pow(clickX - coords.x, 2) + Math.pow(clickY - coords.y, 2));
      if (dist < minDist) {
        minDist = dist;
        closestNode = node;
      }
    });

    if (closestNode) {
      onSelectNode(closestNode);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let found: CyberNode | null = null;
    nodes.forEach((node) => {
      const coords = latLngToCoords(node.location.lat, node.location.lng, canvas.width, canvas.height);
      const dist = Math.sqrt(Math.pow(mouseX - coords.x, 2) + Math.pow(mouseY - coords.y, 2));
      if (dist < 20) {
        found = node;
      }
    });

    setHoveredNode(found);
  };

  return (
    <div className="relative w-full h-[480px] bg-[#080a0f]/80 backdrop-blur-md rounded-lg border border-white/10 shadow-2xl overflow-hidden flex flex-col">
      {/* Map Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-5 py-3 border-b border-white/10 bg-black/40 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white flex items-center gap-2 font-mono">
              GLOBAL THREAT VECTOR RADAR
              <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                LIVE TELEMETRY
              </span>
            </h2>
            <p className="text-xs text-gray-400 font-mono">Click any regional node to inspect firewall status and traffic volume</p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs font-mono text-gray-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span>Operational</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]" />
            <span>Filtered</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] animate-ping" />
            <span>Under Attack</span>
          </div>
        </div>
      </div>

      {/* Map Canvas Canvas */}
      <div className="relative flex-1 w-full h-full cursor-crosshair">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredNode(null)}
          className="w-full h-full block"
        />

        {/* Hover Node Tooltip */}
        {hoveredNode && (
          <div className="absolute bottom-4 left-4 p-3 bg-slate-900/95 border border-cyan-500/40 rounded-xl shadow-2xl backdrop-blur-md pointer-events-none text-xs font-mono z-20 space-y-1.5 max-w-xs">
            <div className="flex items-center justify-between text-cyan-300 font-bold border-b border-slate-800 pb-1">
              <span className="flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5" />
                {hoveredNode.name}
              </span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase ${
                hoveredNode.status === 'under-attack' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                {hoveredNode.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300 pt-0.5">
              <div>
                <span className="text-slate-500">IP:</span> {hoveredNode.ipAddress}
              </div>
              <div>
                <span className="text-slate-500">Load:</span> {hoveredNode.trafficGbps} Gbps
              </div>
              <div className="col-span-2">
                <span className="text-slate-500">Blocked Attacks:</span>{' '}
                <span className="text-amber-400 font-semibold">{hoveredNode.blockedCount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Floating Recent Attack Flash Bar */}
        {recentThreats.length > 0 && (
          <div className="absolute top-3 right-3 max-w-sm p-3 bg-slate-900/90 border border-red-500/30 rounded-xl backdrop-blur-md shadow-xl text-xs space-y-1 z-10 animate-fade-in">
            <div className="flex items-center justify-between font-mono text-red-400 font-bold">
              <span className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-red-500 animate-bounce" />
                LATEST DETECTED THREAT
              </span>
              <span className="text-[10px] text-slate-400">{recentThreats[0].timestamp}</span>
            </div>
            <p className="text-slate-200 font-mono text-[11px] truncate">
              {recentThreats[0].category} <span className="text-slate-400">from</span> {recentThreats[0].sourceLocation.country} ({recentThreats[0].sourceIp})
            </p>
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1">
              <span>Target: {recentThreats[0].targetLocation.city}</span>
              <button
                onClick={() => onSelectThreat(recentThreats[0])}
                className="text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                Inspect Threat &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
