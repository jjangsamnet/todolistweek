import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: string;
  backgroundColor: string;
  animationDuration: string;
  animationDelay: string;
  width: string;
  height: string;
  borderRadius: string;
}

const COLORS = [
  '#f43f5e', // Rose
  '#ec4899', // Pink
  '#d946ef', // Fuchsia
  '#8b5cf6', // Violet
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#f97316', // Orange
];

export const Confetti: React.FC<{ active: boolean; duration?: number }> = ({ active, duration = 3000 }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (active) {
      setVisible(true);
      
      // Generate particles
      const newParticles: Particle[] = Array.from({ length: 80 }).map((_, index) => {
        const size = Math.floor(Math.random() * 8) + 6; // 6px to 14px
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const left = Math.random() * 100 + '%';
        const delay = Math.random() * 0.8 + 's';
        const speed = Math.random() * 1.5 + 1.5 + 's'; // 1.5s to 3s
        const isCircle = Math.random() > 0.5;

        return {
          id: index,
          left,
          backgroundColor: color,
          animationDuration: speed,
          animationDelay: delay,
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: isCircle ? '50%' : '2px',
        };
      });

      setParticles(newParticles);

      // Hide after duration
      const timer = setTimeout(() => {
        setVisible(false);
        setParticles([]);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [active, duration]);

  if (!visible) return null;

  return (
    <div className="confetti-overlay" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            left: p.left,
            backgroundColor: p.backgroundColor,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            width: p.width,
            height: p.height,
            borderRadius: p.borderRadius,
          }}
        />
      ))}
    </div>
  );
};
