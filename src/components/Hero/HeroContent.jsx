import { motion } from "framer-motion";
import CTAButtons from "./CTAButtons";

const titleVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const HeroContent = () => {
  return (
    <div className="max-w-xl">

      {/* Badge */}

      <motion.div
        initial={{ opacity: 0, scale: .8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: .2 }}
        className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-white/5 px-5 py-2 backdrop-blur-xl"
      >
        <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />

        <span className="text-sm tracking-wider text-yellow-300 uppercase">
          Premium Chess Experience
        </span>
      </motion.div>

      {/* Heading */}

      <motion.h1
        variants={titleVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl xl:text-7xl"
      >
        Master
        <br />

        <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-200 bg-clip-text text-transparent">
          Every Move
        </span>
      </motion.h1>

      {/* Subtitle */}

      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .5 }}
        className="mt-6 text-2xl font-semibold text-emerald-300 md:text-3xl"
      >
        Challenge the AI. Improve Your Strategy.
      </motion.h2>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .8 }}
        className="mt-8 text-lg leading-8 text-gray-300"
      >
        Immerse yourself in a beautifully crafted chess platform featuring
        intelligent gameplay, cinematic visuals, smooth animations and a
        premium user experience designed for players of every skill level.
      </motion.p>

      {/* Features */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 grid grid-cols-2 gap-4"
      >
        {[
          "Real-time Matches",
          "Smart AI",
          "Global Rankings",
          "Premium Themes",
        ].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-lg"
          >
            <span className="text-gray-200">{item}</span>
          </div>
        ))}
      </motion.div>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <CTAButtons />
      </motion.div>
    </div>
  );
};

export default HeroContent;