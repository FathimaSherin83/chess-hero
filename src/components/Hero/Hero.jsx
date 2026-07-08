import { motion } from "framer-motion";
import Background from "./Background";
import FloatingPieces from "./FloatingPieces";
import HeroContent from "./HeroContent";
import ChessBoard from "./ChessBoard";
import ParticleField from "./ParticleField";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505]">
      {/* Background */}
      <Background />

      {/* Floating particles */}
      <ParticleField />

      {/* Floating chess pieces */}
      <FloatingPieces />

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center gap-16 px-6 py-16 lg:flex-row lg:px-10">
        {/* Left Side */}
        <motion.div
          className="flex w-full flex-1 justify-center lg:justify-start"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <HeroContent />
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex w-full flex-1 justify-center"
          initial={{ opacity: 0, x: 80, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <ChessBoard />
        </motion.div>
      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
    </section>
  );
};

export default Hero;