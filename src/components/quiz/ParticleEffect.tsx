import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ParticleEffectProps {
  trigger: boolean;
  onComplete?: () => void;
}

export const ParticleEffect = ({ trigger, onComplete }: ParticleEffectProps) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (trigger) {
      // Generate particles
      const newParticles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      
      setParticles(newParticles);
      
      // Clear particles after animation
      const timer = setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [trigger, onComplete]);

  if (!trigger || particles.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 bg-green-400 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            x: [(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 200],
            y: [(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 200],
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
            delay: particle.id * 0.05,
          }}
        />
      ))}
    </div>
  );
}; 