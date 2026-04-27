import React, { useEffect, useRef } from 'react';

interface Props {
  burstSignal?: number;
}

const Background: React.FC<Props> = ({ burstSignal = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstGlowRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: Array<{ x: number; y: number; r: number; dx: number; dy: number; opacity: number }> = [];
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    let frameId = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      burstGlowRef.current += (0 - burstGlowRef.current) * 0.035;
      const glowBoost = burstGlowRef.current;

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, p.opacity + glowBoost * 0.8)})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > width) p.dx = -p.dx;
        if (p.y < 0 || p.y > height) p.dy = -p.dy;
      });

      if (glowBoost > 0.01) {
        const gradient = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, width * 0.45);
        gradient.addColorStop(0, `rgba(167, 139, 250, ${glowBoost * 0.16})`);
        gradient.addColorStop(0.4, `rgba(129, 140, 248, ${glowBoost * 0.1})`);
        gradient.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      }

      frameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!burstSignal) return;
    burstGlowRef.current = 0.95;
  }, [burstSignal]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[linear-gradient(135deg,#020617_0%,#0f172a_52%,#111827_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(129,140,248,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.12),transparent_22%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.04),transparent_30%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
};

export default Background;
