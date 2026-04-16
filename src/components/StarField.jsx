import { useMemo, useState, useEffect } from 'react';

function ShootingStar({ delay }) {
  const style = {
    position: 'absolute',
    width: '2px',
    height: '2px',
    background: 'white',
    borderRadius: '50%',
    top: `${Math.random() * 40}%`,
    left: `${Math.random() * 100}%`,
    boxShadow: '0 0 4px 1px rgba(255,255,255,0.6)',
    animation: `shooting ${1.5 + Math.random()}s linear ${delay}s infinite`,
    opacity: 0,
  };

  return <div style={style} />;
}

export default function StarField() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const layers = useMemo(() => {
    const small = Array.from({ length: 120 }, (_, i) => ({
      id: `s${i}`,
      size: Math.random() * 1.5 + 0.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 5 + 3,
      delay: Math.random() * 6,
      opacity: Math.random() * 0.5 + 0.2,
    }));

    const medium = Array.from({ length: 50 }, (_, i) => ({
      id: `m${i}`,
      size: Math.random() * 2 + 1.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 4 + 2,
      delay: Math.random() * 4,
      opacity: Math.random() * 0.4 + 0.4,
    }));

    const bright = Array.from({ length: 15 }, (_, i) => ({
      id: `b${i}`,
      size: Math.random() * 2 + 2.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 3 + 1.5,
      delay: Math.random() * 3,
      opacity: 0.8,
      glow: true,
    }));

    return [...small, ...medium, ...bright];
  }, []);

  const shootingStars = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => ({
      id: i,
      delay: i * 6 + Math.random() * 4,
    }));
  }, []);

  if (!mounted) return null;

  return (
    <div className="star-field">
      {/* Nebula blobs */}
      <div className="nebula-blob" style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.2), transparent 70%)', width: '600px', height: '600px', top: '5%', left: '-10%' }} />
      <div className="nebula-blob" style={{ background: 'radial-gradient(ellipse, rgba(236,72,153,0.12), transparent 70%)', width: '500px', height: '500px', top: '45%', right: '-8%', animationDelay: '-12s' }} />
      <div className="nebula-blob" style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.1), transparent 70%)', width: '450px', height: '450px', bottom: '0%', left: '25%', animationDelay: '-6s' }} />
      <div className="nebula-blob" style={{ background: 'radial-gradient(ellipse, rgba(6,182,212,0.08), transparent 70%)', width: '350px', height: '350px', top: '20%', right: '20%', animationDelay: '-18s' }} />

      {/* Stars */}
      {layers.map((star) => (
        <div
          key={star.id}
          className={`star ${star.glow ? 'star-glow' : ''}`}
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            '--duration': `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars.map((s) => (
        <ShootingStar key={s.id} delay={s.delay} />
      ))}
    </div>
  );
}
