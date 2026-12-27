import './background.css';
import type { CSSProperties } from 'react';

type Spore = {
  size: number;
  left: number;
  top: number;
  color: string;
  borderWidth: number;
  opacity: number;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
};

const SPORES: Spore[] = Array.from({ length: 26 }, (_, i) => ({
  size: 6 + Math.random() * 30,
  left: Math.random() * 100,
  top: Math.random() * 100,
  color: ['#A6FF00', '#FF8A00', '#FF2BD6', '#00F0FF'][i % 4],
  borderWidth: 2 + Math.random() * 2,
  opacity: 0.15 + Math.random() * 0.3,
  dx: Math.random() * 160 - 80,
  dy: -(80 + Math.random() * 220),
  duration: 10 + Math.random() * 14,
  delay: -Math.random() * 14,
}));

const PULSES: CSSProperties[] = [
  {
    width: 420,
    height: 420,
    background: '#A6FF00',
    top: '-140px',
    right: '-120px',
    opacity: 0.12,
  },
  {
    width: 380,
    height: 380,
    background: '#FF8A00',
    bottom: '-120px',
    left: '-100px',
    opacity: 0.1,
    animationDelay: '-4s',
  },
  {
    width: 300,
    height: 300,
    background: '#FF2BD6',
    top: '40%',
    left: '-140px',
    opacity: 0.08,
    animationDelay: '-2s',
  },
];

export function Background() {
  return (
    <div className="bg-fx">
      <div className="bg-fx__grid" />

      {PULSES.map((pulse, i) => (
        <div key={i} className="pulse" style={pulse} />
      ))}

      {SPORES.map((s, i) => (
        <span
          key={i}
          className="spore"
          style={
            {
              width: s.size,
              height: s.size,
              left: `${s.left}%`,
              top: `${s.top}%`,
              borderColor: s.color,
              borderWidth: s.borderWidth,
              boxShadow: `0 0 ${8 + s.size / 2}px ${s.color}44`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
              '--op': s.opacity,
              '--dx': `${s.dx}px`,
              '--dy': `${s.dy}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
