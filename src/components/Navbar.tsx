import React, { useState, useEffect } from 'react';
import { BackgroundMode } from '../types';
import { cyberAudio } from '../utils/audio';
import {
  Shield,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Tv,
  Settings,
  Flame,
  Maximize2,
  Minimize2,
  Sparkles,
  Radio,
  Layers,
  Activity,
  UserCheck
} from 'lucide-react';

interface NavbarProps {
  bgMode: BackgroundMode;
  onChangeBgMode: (mode: BackgroundMode) => void;
  bgSpeed: number;
  onChangeBgSpeed: (speed: number) => void;
  isBgPaused: boolean;
  onToggleBgPause: () => void;
  showScanlines: boolean;
  onToggleScanlines: () => void;
  colorTheme: 'cyan' | 'emerald' | 'crimson' | 'violet';
  onChangeColorTheme: (theme: 'cyan' | 'emerald' | 'crimson' | 'violet') => void;
  onTriggerAttackSimulation: (type: string) => void;
  onOpenRecoverySuite?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bgMode,
  onChangeBgMode,
  bgSpeed,
  onChangeBgSpeed,
  isBgPaused,
  onToggleBgPause,
  showScanlines,
  onToggleScanlines,
  colorTheme,
  onChangeColorTheme,
  onTriggerAttackSimulation,
  onOpenRecoverySuite
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);
  const [timeUtc, setTimeUtc] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeUtc(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleMute = () => {
    const muted = cyberAudio.toggleMute();
    setIsMuted(muted);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-black/60 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand & SOC Status */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-500 rounded-sm flex items-center justify-center rotate-45 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <div className="w-3.5 h-3.5 bg-white rounded-full -rotate-45"></div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <span className="font-serif italic text-2xl tracking-tight text-white">
                Aegis<span className="font-sans not-italic font-light text-blue-400">Sentinel</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30 tracking-widest uppercase flex items-center gap-1 shrink-0 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping"></span>
                Synth Product &bull; WA
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e] animate-pulse"></div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-green-400 font-mono">Network: Protected</span>
          </div>
        </div>

        {/* Center Quick Simulation Attack Triggers */}
        <div className="hidden lg:flex items-center gap-2">
          <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest mr-1">Simulate Threat:</span>
          <button
            onClick={() => {
              cyberAudio.playAlert();
              onTriggerAttackSimulation('Massive DDoS Attack');
            }}
            className="px-3 py-1.5 rounded bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer hover:shadow-[0_0_12px_rgba(239,68,68,0.3)]"
          >
            <Flame className="w-3.5 h-3.5" />
            DDoS Surge
          </button>
          <button
            onClick={() => {
              cyberAudio.playAlert();
              onTriggerAttackSimulation('Zero-Day Ransomware Outbreak');
            }}
            className="px-3 py-1.5 rounded bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer hover:shadow-[0_0_12px_rgba(245,158,11,0.3)]"
          >
            <Activity className="w-3.5 h-3.5" />
            Ransomware
          </button>

          {onOpenRecoverySuite && (
            <button
              onClick={onOpenRecoverySuite}
              className="px-3 py-1.5 rounded bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer hover:shadow-[0_0_12px_rgba(59,130,246,0.4)] uppercase font-bold"
            >
              <UserCheck className="w-3.5 h-3.5 text-blue-400" />
              ATO & Recovery Suite
            </button>
          )}
        </div>

        {/* Right Controls: Background Settings, Audio, Fullscreen, Clock */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-gray-400 hidden xl:inline-block">{timeUtc}</span>

          {/* Audio Toggle */}
          <button
            onClick={handleToggleMute}
            className={`p-2 rounded border text-xs font-mono transition-all cursor-pointer ${
              !isMuted
                ? 'bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-[0_0_10px_rgba(59,130,246,0.3)]'
                : 'bg-black/40 border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20'
            }`}
            title={isMuted ? 'Unmute Cyber SFX' : 'Mute Cyber SFX'}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={handleToggleFullscreen}
            className="p-2 rounded bg-black/40 border border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20 transition-all cursor-pointer hidden sm:block"
            title="Toggle Fullscreen Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Settings / Background Video Drawer Toggle Button */}
          <button
            onClick={() => setShowSettingsDrawer(!showSettingsDrawer)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono border uppercase tracking-wider transition-all cursor-pointer ${
              showSettingsDrawer
                ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                : 'bg-black/40 border-white/10 text-gray-300 hover:bg-white/5 hover:border-white/20'
            }`}
          >
            <Layers className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">Visual Loop Controls</span>
          </button>
        </div>
      </div>

      {/* Floating Background Video / Animation Controls Drawer */}
      {showSettingsDrawer && (
        <div className="max-w-7xl mx-auto mt-4 p-5 bg-[#080a0f]/95 border border-white/10 rounded-lg shadow-2xl backdrop-blur-2xl grid grid-cols-1 md:grid-cols-4 gap-5 animate-fade-in font-mono text-xs">
          {/* Background Mode */}
          <div className="space-y-1.5">
            <label className="text-gray-400 uppercase tracking-widest font-semibold text-[10px] flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5 text-blue-400" /> Video Background Mode
            </label>
            <select
              value={bgMode}
              onChange={(e) => onChangeBgMode(e.target.value as BackgroundMode)}
              className="w-full bg-black/60 border border-white/10 rounded px-2.5 py-1.5 text-blue-300 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="global-mesh">Global Threat Mesh 3D</option>
              <option value="matrix-rain">Matrix Code Digital Stream</option>
              <option value="hex-grid">Hexagon Defense Core Grid</option>
              <option value="cyber-highway">Sub-Space Cyber Tunnel</option>
            </select>
          </div>

          {/* Color Palette */}
          <div className="space-y-1.5">
            <label className="text-gray-400 uppercase tracking-widest font-semibold text-[10px]">
              Neon Palette Theme
            </label>
            <div className="flex items-center gap-2">
              {(['cyan', 'emerald', 'crimson', 'violet'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => onChangeColorTheme(theme)}
                  className={`flex-1 py-1.5 rounded capitalize border text-[11px] transition-all cursor-pointer ${
                    colorTheme === theme
                      ? 'bg-blue-600/40 text-white font-bold border-blue-400 shadow-md'
                      : 'bg-black/40 text-gray-400 border-white/10 hover:text-gray-200 hover:border-white/20'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          {/* Speed Control & Pause */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-gray-400 font-semibold text-[10px]">
              <span className="uppercase tracking-widest">Loop Speed ({bgSpeed}x)</span>
              <button
                onClick={onToggleBgPause}
                className="text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                {isBgPaused ? <Play className="w-3 h-3 fill-blue-400" /> : <Pause className="w-3 h-3" />}
                {isBgPaused ? 'Play' : 'Pause'}
              </button>
            </div>
            <input
              type="range"
              min="0.2"
              max="3"
              step="0.1"
              value={bgSpeed}
              onChange={(e) => onChangeBgSpeed(parseFloat(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>

          {/* CRT Scanlines Overlay */}
          <div className="space-y-1.5 flex flex-col justify-end">
            <button
              onClick={onToggleScanlines}
              className={`w-full py-2 px-3 rounded border transition-all flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider ${
                showScanlines
                  ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                  : 'bg-black/40 text-gray-400 border-white/10 hover:text-gray-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>CRT Filter: {showScanlines ? 'ACTIVE' : 'OFF'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
