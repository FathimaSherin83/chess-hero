import { motion, useMotionValue, useSpring } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

const MagneticButton = ({
  children,
  primary = false,
  icon,
}) => {
  const ref = useRef(null);

  const [ripples, setRipples] = useState([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 150,
    damping: 12,
  });

  const y = useSpring(mouseY, {
    stiffness: 150,
    damping: 12,
  });

  const handleMove = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;

    mouseX.set(dx * 0.18);
    mouseY.set(dy * 0.18);
  };

  const reset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const createRipple = (e) => {
    const rect = ref.current.getBoundingClientRect();

    const ripple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    setRipples((prev) => [...prev, ripple]);

    setTimeout(() => {
      setRipples((prev) =>
        prev.filter((r) => r.id !== ripple.id)
      );
    }, 700);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={createRipple}
      style={{
        x,
        y,
      }}
      whileHover={{
        scale: 1.04,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className={`
        relative
        overflow-hidden
        rounded-2xl
        px-8
        py-4
        font-semibold
        transition-all
        duration-300
        border
        
        ${
          primary
            ? "bg-gradient-to-r from-yellow-500 to-yellow-400 text-black border-yellow-300 shadow-[0_0_30px_rgba(212,175,55,.35)]"
            : "bg-white/5 border-white/10 text-white backdrop-blur-xl"
        }
      `}
    >
      {/* Shine */}

      <motion.div
        animate={{
          x: ["-150%", "250%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-y-0 w-16 rotate-12 bg-white/20 blur-lg"
      />

      {/* Ripple */}

      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{
            width: 0,
            height: 0,
            opacity: 0.4,
          }}
          animate={{
            width: 300,
            height: 300,
            opacity: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
          className="absolute rounded-full bg-white/30 -translate-x-1/2 -translate-y-1/2"
        />
      ))}

      <motion.div
        whileHover={{
          x: 4,
        }}
        className="relative z-10 flex items-center gap-3"
      >
        {icon}

        {children}

        <ArrowRight size={18} />
      </motion.div>
    </motion.button>
  );
};

const CTAButtons = () => {
  return (
    <div className="mt-10 flex flex-col sm:flex-row gap-5">
      <MagneticButton
        primary
        icon={<Play size={18} fill="currentColor" />}
      >
        Play Now
      </MagneticButton>

      <MagneticButton>
        Learn More
      </MagneticButton>
    </div>
  );
};

export default CTAButtons;