import React, { useEffect, useRef } from 'react';
import { BackgroundMode } from '../types';

interface BackgroundCanvasProps {
  mode: BackgroundMode;
  speed: number;
  isPaused: boolean;
  showScanlines: boolean;
  colorTheme: 'cyan' | 'emerald' | 'crimson' | 'violet';
  intensityModifier?: number; // Spikes during attack simulations
}

export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({
  mode,
  speed,
  isPaused,
  showScanlines,
  colorTheme,
  intensityModifier = 1
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Theme Color Palette
    const getColors = () => {
      switch (colorTheme) {
        case 'emerald':
          return { primary: '#10b981', secondary: '#059669', glow: 'rgba(16, 185, 129, 0.4)', bg: '#021810' };
        case 'crimson':
          return { primary: '#ef4444', secondary: '#dc2626', glow: 'rgba(239, 68, 68, 0.4)', bg: '#1c0303' };
        case 'violet':
          return { primary: '#a855f7', secondary: '#9333ea', glow: 'rgba(168, 85, 247, 0.4)', bg: '#130424' };
        case 'cyan':
        default:
          return { primary: '#06b6d4', secondary: '#3b82f6', glow: 'rgba(6, 182, 212, 0.4)', bg: '#030712' };
      }
    };

    // --- Mode 1: Global Cyber Mesh Particles ---
    const particlesCount = Math.min(120 * intensityModifier, 250);
    const particles = Array.from({ length: particlesCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1000,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      radius: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2
    }));

    // --- Mode 2: Matrix Digital Code Rain ---
    const matrixChars = '0101010101ABCDEF0123456789アイウエオカキクケコサシスセソタチツテト';
    const fontSize = 16;
    const columns = Math.floor(width / fontSize) + 1;
    const drops: number[] = Array.from({ length: columns }, () => Math.floor(Math.random() * -100));

    // --- Mode 3: Hexagon Grid ---
    let scanLineY = 0;

    // --- Mode 4: Cyber Tunnel / Highway ---
    const linesCount = 28;
    let highwayOffset = 0;

    let time = 0;

    const render = () => {
      if (!isPaused) {
        time += 0.015 * speed;
      }

      const colors = getColors();

      // Clear Canvas with trail fade
      ctx.fillStyle = mode === 'matrix-rain' ? 'rgba(3, 7, 18, 0.15)' : 'rgba(3, 7, 18, 0.35)';
      ctx.fillRect(0, 0, width, height);

      if (mode === 'global-mesh') {
        // Draw connected mesh network
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!isPaused) {
            p.x += p.vx * speed * intensityModifier;
            p.y += p.vy * speed * intensityModifier;
            p.pulse += 0.03 * speed;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;
          }

          const currentRadius = p.radius + Math.sin(p.pulse) * 0.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
          ctx.fillStyle = colors.primary;
          ctx.shadowBlur = 10;
          ctx.shadowColor = colors.primary;
          ctx.fill();

          // Connect nearby particles
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = colors.glow;
              ctx.lineWidth = (1 - dist / 130) * 1.5;
              ctx.shadowBlur = 0;
              ctx.stroke();
            }
          }
        }

        // Draw ambient rotating cyber grid ring
        ctx.save();
        ctx.translate(width / 2, height / 2);
        ctx.rotate(time * 0.2);
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(width, height) * 0.38, 0, Math.PI * 2);
        ctx.strokeStyle = colors.glow;
        ctx.setLineDash([12, 18]);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.rotate(-time * 0.4);
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(width, height) * 0.26, 0, Math.PI * 2);
        ctx.strokeStyle = colors.primary;
        ctx.setLineDash([30, 10, 5, 10]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

      } else if (mode === 'matrix-rain') {
        ctx.font = `${fontSize}px monospace`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = colors.primary;

        for (let i = 0; i < drops.length; i++) {
          const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          ctx.fillStyle = Math.random() > 0.88 ? '#ffffff' : colors.primary;
          ctx.fillText(char, x, y);

          if (y > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          if (!isPaused) {
            drops[i] += 1 * speed;
          }
        }
      } else if (mode === 'hex-grid') {
        const hexRadius = 38;
        const hexWidth = Math.sqrt(3) * hexRadius;
        const hexHeight = 2 * hexRadius;

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;

        if (!isPaused) {
          scanLineY = (scanLineY + 3 * speed * intensityModifier) % height;
        }

        for (let y = -hexRadius; y < height + hexRadius; y += hexHeight * 0.75) {
          const isOdd = Math.floor(y / (hexHeight * 0.75)) % 2 !== 0;
          const xOffset = isOdd ? hexWidth / 2 : 0;

          for (let x = -hexWidth + xOffset; x < width + hexWidth; x += hexWidth) {
            const distToScan = Math.abs(y - scanLineY);
            if (distToScan < 80) {
              const alpha = 1 - distToScan / 80;
              ctx.strokeStyle = colors.primary;
              ctx.shadowBlur = 12;
              ctx.shadowColor = colors.primary;
              ctx.lineWidth = 1.5;
            } else {
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
              ctx.shadowBlur = 0;
              ctx.lineWidth = 0.8;
            }

            ctx.beginPath();
            for (let side = 0; side < 6; side++) {
              const angle = (Math.PI / 3) * side;
              const hx = x + hexRadius * Math.sin(angle);
              const hy = y + hexRadius * Math.cos(angle);
              if (side === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.stroke();
          }
        }

        // Horizontal laser beam line
        ctx.beginPath();
        ctx.moveTo(0, scanLineY);
        ctx.lineTo(width, scanLineY);
        ctx.strokeStyle = colors.primary;
        ctx.shadowBlur = 15;
        ctx.shadowColor = colors.primary;
        ctx.lineWidth = 2;
        ctx.stroke();

      } else if (mode === 'cyber-highway') {
        const cx = width / 2;
        const cy = height / 2;

        if (!isPaused) {
          highwayOffset = (highwayOffset + 0.05 * speed * intensityModifier) % 1;
        }

        // Perspective perspective lines
        ctx.strokeStyle = colors.glow;
        ctx.lineWidth = 1.2;

        for (let i = 0; i < linesCount; i++) {
          const angle = (i / linesCount) * Math.PI * 2;
          const ex = cx + Math.cos(angle) * Math.max(width, height);
          const ey = cy + Math.sin(angle) * Math.max(width, height);

          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }

        // Expanding perspective tunnel rings
        for (let r = 0.1 + (highwayOffset % 0.1); r < 1.5; r += 0.12) {
          const radius = Math.pow(r, 2.2) * Math.min(width, height) * 0.8;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = colors.primary;
          ctx.shadowBlur = 10;
          ctx.shadowColor = colors.primary;
          ctx.lineWidth = Math.min(3, r * 2);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode, speed, isPaused, colorTheme, intensityModifier]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {showScanlines && (
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.8) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))',
            backgroundSize: '100% 4px, 6px 100%'
          }}
        />
      )}
      {/* Vignette dark edge gradient */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_40%,_rgba(3,7,18,0.85)_100%)]" />
    </div>
  );
};
