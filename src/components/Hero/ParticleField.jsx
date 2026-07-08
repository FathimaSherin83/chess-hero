import { motion } from "framer-motion";

const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  size: Math.random() * 6 + 2,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 10 + 12,
  delay: Math.random() * 6,
  opacity: Math.random() * 0.5 + 0.2,
}));

const ParticleField = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            background:
              particle.id % 3 === 0
                ? "#D4AF37"
                : particle.id % 3 === 1
                ? "#10B981"
                : "#FFFFFF",
            boxShadow:
              particle.id % 3 === 0
                ? "0 0 12px rgba(212,175,55,.9)"
                : particle.id % 3 === 1
                ? "0 0 10px rgba(16,185,129,.9)"
                : "0 0 8px rgba(255,255,255,.8)",
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, 20, -20, 0],
            opacity: [
              particle.opacity,
              particle.opacity + 0.25,
              particle.opacity,
            ],
            scale: [1, 1.3, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: particle.duration,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Large Ambient Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/10 blur-[140px]"
      />

      {/* Emerald Glow */}

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-[120px]"
      />
    </div>
  );
};

export default ParticleField;