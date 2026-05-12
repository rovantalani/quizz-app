import { useMemo } from 'react';

const COLORS = [
  '#58CC02', '#FF9600', '#FF4B4B', '#1CB0F6',
  '#CE82FF', '#FFD900', '#FF6B9D', '#00D4AA',
];

interface Piece {
  id: number;
  x: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
  shape: 0 | 1 | 2; // 0=square, 1=circle, 2=rect
  swayDir: number;
}

export default function Confetti() {
  const pieces = useMemo<Piece[]>(() => (
    Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[i % COLORS.length],
      size: Math.random() * 10 + 7,
      delay: Math.random() * 4,
      duration: Math.random() * 2.5 + 2,
      rotation: Math.random() * 360,
      shape: (Math.floor(Math.random() * 3)) as 0 | 1 | 2,
      swayDir: Math.random() > 0.5 ? 1 : -1,
    }))
  ), []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden>
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute confetti-piece"
          style={{
            left: `${p.x}%`,
            top: 0,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <div
            style={{
              width: p.shape === 2 ? p.size * 0.5 : p.size,
              height: p.shape === 2 ? p.size * 1.6 : p.size,
              backgroundColor: p.color,
              borderRadius: p.shape === 1 ? '50%' : p.shape === 0 ? '2px' : '1px',
              transform: `rotate(${p.rotation}deg)`,
              opacity: 0.9,
            }}
          />
        </div>
      ))}
    </div>
  );
}
