import { motion } from "framer-motion";

const Background = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Base Background */}

      <div className="absolute inset-0 bg-[#050505]" />

      {/* Aurora Glow 1 */}

      <motion.div
        animate={{
          x: [-80, 80, -80],
          y: [-40, 40, -40],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-32 h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-[140px]"
      />

      {/* Aurora Glow 2 */}

      <motion.div
        animate={{
          x: [60, -60, 60],
          y: [50, -30, 50],
          scale: [1.1, 0.9, 1.1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-0 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[130px]"
      />

      {/* Aurora Glow 3 */}

      <motion.div
        animate={{
          x: [-40, 50, -40],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[170px]"
      />

      {/* Grid Overlay */}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial Vignette */}

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 35%, rgba(5,5,5,.75) 100%)",
        }}
      />

      {/* Animated Light Sweep */}

      <motion.div
        animate={{
          x: ["-120%", "150%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 h-full w-40 rotate-12 bg-gradient-to-r from-transparent via-white/5 to-transparent blur-2xl"
      />

      {/* Top Glow */}

      <div className="absolute top-0 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full bg-yellow-400/10 blur-[120px]" />

      {/* Bottom Glow */}

      <div className="absolute bottom-0 left-1/2 h-52 w-[80%] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[140px]" />
    </div>
  );
};

export default Background;