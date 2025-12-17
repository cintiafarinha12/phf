
import React, { useEffect, useRef } from 'react';
import { useMobile } from '../hooks/useMobile';

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  targetAlpha: number;

  constructor(w: number, h: number) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.size = Math.random() * 2 + 0.5;
    this.alpha = 0;
    this.targetAlpha = Math.random() * 0.6 + 0.2;
  }

  update(w: number, h: number, mouse: { x: number, y: number }) {
    if (this.alpha < this.targetAlpha) this.alpha += 0.01;

    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0) { this.x = 0; this.vx *= -1; }
    if (this.x > w) { this.x = w; this.vx *= -1; }
    if (this.y < 0) { this.y = 0; this.vy *= -1; }
    if (this.y > h) { this.y = h; this.vy *= -1; }

    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const distSq = dx * dx + dy * dy;
    const mouseDistSq = 22500;

    if (distSq < mouseDistSq && distSq > 0) {
        const dist = Math.sqrt(distSq);
        const force = (150 - dist) / 150;
        const forceX = (dx / dist) * force * 1.5;
        const forceY = (dy / dist) * force * 1.5;
        this.x -= forceX;
        this.y -= forceY;
    }
  }

  draw(ctx: CanvasRenderingContext2D, theme: 'light' | 'dark') {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = theme === 'dark' ? '#a78bfa' : '#7c3aed';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Aurora {
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  gradient: CanvasGradient | null = null;

  constructor(w: number, h: number, color: string) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.radius = Math.random() * 300 + 200;
    this.color = color;
    this.vx = (Math.random() - 0.5) * 0.2;
    this.vy = (Math.random() - 0.5) * 0.2;
  }

  update(w: number, h: number) {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < -200 || this.x > w + 200) this.vx *= -1;
    if (this.y < -200 || this.y > h + 200) this.vy *= -1;
    this.gradient = null;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (!isFinite(this.x) || !isFinite(this.y)) return;
    try {
        if (!this.gradient) {
            this.gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
            this.gradient.addColorStop(0, this.color);
            this.gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = this.gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    } catch (e) {}
  }
}

class SpatialGrid {
  cellSize: number;
  grid: Map<string, Particle[]>;
  constructor(cellSize: number) {
    this.cellSize = cellSize;
    this.grid = new Map();
  }
  clear() { this.grid.clear(); }
  insert(particle: Particle) {
    const cellX = Math.floor(particle.x / this.cellSize);
    const cellY = Math.floor(particle.y / this.cellSize);
    const key = `${cellX},${cellY}`;
    if (!this.grid.has(key)) this.grid.set(key, []);
    this.grid.get(key)!.push(particle);
  }
  getNearby(particle: Particle): Particle[] {
    const cellX = Math.floor(particle.x / this.cellSize);
    const cellY = Math.floor(particle.y / this.cellSize);
    const nearby: Particle[] = [];
    for (let x = cellX - 1; x <= cellX + 1; x++) {
      for (let y = cellY - 1; y <= cellY + 1; y++) {
        const key = `${x},${y}`;
        const cell = this.grid.get(key);
        if (cell) nearby.push(...cell);
      }
    }
    return nearby;
  }
}

interface InteractiveBackgroundProps {
    theme?: 'light' | 'dark';
}

export const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({ theme = 'light' }) => {
  const isMobile = useMobile();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const aurorasRef = useRef<Aurora[]>([]);
  const spatialGridRef = useRef<SpatialGrid>(new SpatialGrid(150));
  const sizeRef = useRef({ w: 0, h: 0 });
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    if (isMobile) {
      // Mobile: mostrar apenas gradient estático
      return;
    }
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let lastFrameTime = 0;

    const render = (currentTime: number = 0) => {
        const deltaTime = currentTime - lastFrameTime;
        // Mobile: throttle a 30fps (33ms). Desktop: 60fps (16ms)
        const targetDelta = isMobile ? 33 : 16;
        if (deltaTime < targetDelta) {
            animationFrameId = requestAnimationFrame(render);
            return;
        }
        lastFrameTime = currentTime;
        const { w, h } = sizeRef.current;
        if (w <= 0 || h <= 0) {
             animationFrameId = requestAnimationFrame(render);
             return;
        }
        if (theme === 'light') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
        } else {
            ctx.clearRect(0, 0, w, h);
        }
        
        ctx.save();
        aurorasRef.current.forEach(a => { a.update(w, h); a.draw(ctx); });
        spatialGridRef.current.clear();
        particlesRef.current.forEach(p => { 
            p.update(w, h, mouseRef.current); 
            spatialGridRef.current.insert(p); 
            p.draw(ctx, theme);
        });
        ctx.restore();
        animationFrameId = requestAnimationFrame(render);
    };

    const updateSize = () => {
        if (!container || !canvas) return;
        const rect = container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        sizeRef.current = { w: rect.width, h: rect.height };
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        if (particlesRef.current.length === 0) {
            const particleCount = Math.min(Math.floor((rect.width * rect.height) / 15000), 50);
            for (let i = 0; i < particleCount; i++) particlesRef.current.push(new Particle(rect.width, rect.height));
            aurorasRef.current.push(new Aurora(rect.width, rect.height, 'rgba(124, 58, 237, 0.12)'));
        }
    };

    window.addEventListener('resize', updateSize);
    updateSize();
    render();
    return () => {
        window.removeEventListener('resize', updateSize);
        cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile, theme]);

  if (isMobile) {
      return (
          <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
               <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-transparent' : 'bg-white'}`}></div>
               <div className={`absolute top-0 right-0 w-[250px] h-[250px] rounded-full blur-[80px] will-change-transform ${theme === 'dark' ? 'bg-primary-500/10' : 'bg-primary-200/20'}`} style={{ transform: 'translateZ(0)' }}></div>
               <div className={`absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full blur-[80px] will-change-transform ${theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-200/20'}`} style={{ transform: 'translateZ(0)' }}></div>
               <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#7c3aed 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          </div>
      );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
